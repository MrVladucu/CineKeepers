// src/app/services/user-movies.ts
import { Injectable, inject } from '@angular/core';
import { SupabaseClient, createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { AuthService } from './auth';
import { UserMovie } from '../models/user-movie';

@Injectable({
  providedIn: 'root'
})
export class UserMoviesService {
  private supabase: SupabaseClient;
  private authService = inject(AuthService);

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  // Leer (Read)
  async getMyMovies(): Promise<UserMovie[]> {
    const { data, error } = await this.supabase
      .from('user_movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  // Crear (Create)
  async addMovie(movie: UserMovie): Promise<UserMovie> {
    const user = this.authService.currentUser();
    if (!user) throw new Error('Usuario no autenticado');

    const { data, error } = await this.supabase
      .from('user_movies')
      .insert({ ...movie, user_id: user.id })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Actualizar (Update)
  async updateStatus(id: string, status: 'visto' | 'pendiente'): Promise<UserMovie> {
    const { data, error } = await this.supabase
      .from('user_movies')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Borrar (Delete)
  async deleteMovie(id: string): Promise<void> {
    const { error } = await this.supabase
      .from('user_movies')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}
