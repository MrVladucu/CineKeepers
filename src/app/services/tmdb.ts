import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';

/**
 * Servicio para la comunicación con la API externa de The Movie Database (TMDB).
 * Se encarga de recuperar la información de películas populares y detalles específicos.
 */

@Injectable({
  providedIn: 'root'
})
export class TmdbService {
  private http = inject(HttpClient);
  private baseUrl = environment.tmdbBaseUrl;
  private apiKey = environment.tmdbApiKey;

  /**
   * Consulta el listado de películas populares de forma paginada.
   * @param page Número de la página de resultados a solicitar.
   * @returns Observable con la respuesta de la API de TMDB.
   */
  getPopularMovies(page: number = 1) {
    return this.http.get<any>(`${this.baseUrl}/movie/popular?api_key=${this.apiKey}&language=es-ES&page=${page}`);
  }

  /**
   * Obtiene la información detallada de una película específica por su ID.
   * @param id Identificador único de la película en TMDB.
   * @returns Observable con los datos completos de la película.
   */
  getMovieById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`);
  }
}
