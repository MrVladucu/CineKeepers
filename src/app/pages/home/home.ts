import { Component, inject, OnInit, signal, viewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { delay } from 'rxjs/operators';
import { TmdbService } from '../../services/tmdb';
import { UserMoviesService } from '../../services/user-movies';
import { AuthService } from '../../services/auth';
import { Movie } from '../../models/movie';
import { UserMovie } from '../../models/user-movie';
import { Loader } from '../../components/loader/loader';
import { Notification } from '../../components/notification/notification';

/**
 * Componente principal de la página de Inicio.
 * Muestra el listado de películas populares consumiendo la API de TMDB
 * e implementa scroll infinito para la paginación.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Loader, Notification, CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  // Inyección de dependencias
  private tmdbService = inject(TmdbService);
  private userMoviesService = inject(UserMoviesService);
  public authService = inject(AuthService); // Público para usarlo en el HTML

  // Estado reactivo con Signals
  movies = signal<Movie[]>([]);
  isLoading = signal<boolean>(false);
  currentPage = signal<number>(1);

  // Acceso al componente hijo de notificación
  notification = viewChild(Notification);

  ngOnInit(): void {
    // Cargamos la primera página al iniciar el componente
    this.loadMovies(this.currentPage());
  }

  /**
   * Escucha el evento de scroll del navegador para implementar el Infinite Scroll.
   * Cuando el usuario llega cerca del final de la página, carga más películas.
   */
  @HostListener('window:scroll', [])
  onScroll(): void {
    // Evitamos hacer múltiples peticiones si ya está cargando
    if (this.isLoading()) return;

    // Calculamos la posición actual del scroll
    const pos = (document.documentElement.scrollTop || document.body.scrollTop) + window.innerHeight;
    const max = document.documentElement.scrollHeight;

    // Si estamos a menos de 100px del final de la página, pedimos la siguiente página
    if (max - pos < 100) {
      this.loadMoreMovies();
    }
  }

  /**
   * Obtiene las películas de la API y actualiza el estado.
   * @param page Número de página a solicitar a TMDB.
   */
  loadMovies(page: number) {
    this.isLoading.set(true);

    this.tmdbService.getPopularMovies(page)
      .pipe(delay(500)) // Pequeño delay para apreciar el loader
      .subscribe({
        next: (response) => {
          if (page === 1) {
            // Si es la primera página, inicializamos el array
            this.movies.set(response.results);
          } else {
            // Si son páginas siguientes, concatenamos los nuevos resultados
            this.movies.update(currentMovies => [...currentMovies, ...response.results]);
          }
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Error obteniendo películas:', err);
          this.isLoading.set(false);
          this.notification()?.show('Error al conectar con el servidor de películas');
        }
      });
  }

  /**
   * Incrementa el contador de páginas y dispara la carga de más películas.
   */
  loadMoreMovies() {
    this.currentPage.update(page => page + 1);
    this.loadMovies(this.currentPage());
  }

  /**
   * Guarda una película en la base de datos de Supabase del usuario (Create - CRUD).
   * @param movie Objeto de la película proporcionado por TMDB.
   * @param status Estado elegido ('visto' o 'pendiente').
   */
  async saveMovie(movie: Movie, status: 'visto' | 'pendiente') {
    try {
      const userMovie: UserMovie = {
        movie_id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        status: status
      };

      await this.userMoviesService.addMovie(userMovie);

      // Feedback visual de éxito
      this.notification()?.show(`"${movie.title}" guardada como ${status}`);

    } catch (error: any) {
      console.error('Error al guardar:', error);
      // Feedback visual de error
      this.notification()?.show('Error: No se pudo guardar la película');
    }
  }
}
