import { Component, inject, OnInit, signal, viewChild } from '@angular/core';
import { UserMoviesService } from '../../services/user-movies';
import { UserMovie } from '../../models/user-movie';
import { AuthService } from '../../services/auth';
import { Loader } from '../../components/loader/loader';
import { Notification } from '../../components/notification/notification';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-list',
  standalone: true,
  imports: [Loader, Notification, CommonModule],
  templateUrl: './my-list.html',
  styleUrl: './my-list.scss'
})
export class MyList implements OnInit {
  private userMoviesService = inject(UserMoviesService);
  public authService = inject(AuthService);

  // Signals para estado reactivo
  movies = signal<UserMovie[]>([]);
  isLoading = signal<boolean>(true);

  // Acceso a notificaciones
  notification = viewChild(Notification);

  ngOnInit() {
    this.loadMyMovies();
  }

  /**
   * Carga la colección personal del usuario desde Supabase
   */
  async loadMyMovies() {
    this.isLoading.set(true);
    try {
      // Simulamos un pequeño delay para mostrar el spinner (Check 29)
      const data = await this.userMoviesService.getMyMovies();
      setTimeout(() => {
        this.movies.set(data);
        this.isLoading.set(false);
      }, 800);
    } catch (error) {
      this.isLoading.set(false);
      this.notification()?.show('Error al cargar tu lista');
    }
  }

  /**
   * Actualiza el estado de la película (Update - CRUD)
   */
  async toggleStatus(movie: UserMovie) {
    if (!movie.id) return;
    const newStatus = movie.status === 'visto' ? 'pendiente' : 'visto';

    try {
      await this.userMoviesService.updateStatus(movie.id, newStatus);
      this.notification()?.show(`Estado actualizado a ${newStatus}`);
      this.loadMyMovies(); // Recargamos para refrescar la UI
    } catch (error) {
      this.notification()?.show('No se pudo actualizar el estado');
    }
  }

  /**
   * Elimina la película de la colección (Delete - CRUD)
   */
  async deleteMovie(id?: string) {
    if (!id) return;

    if (confirm('¿Eliminar de tu lista?')) {
      try {
        await this.userMoviesService.deleteMovie(id);
        this.movies.update(current => current.filter(m => m.id !== id));
        this.notification()?.show('Película eliminada correctamente');
      } catch (error) {
        this.notification()?.show('Error al eliminar');
      }
    }
  }
}
