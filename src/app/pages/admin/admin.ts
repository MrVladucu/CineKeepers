import { Component, inject, OnInit, signal } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin implements OnInit {
  private supabase: SupabaseClient;
  totalUsers = signal<number>(0);

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  ngOnInit() {
    this.loadUserCount();
  }

  async loadUserCount() {
    // Pedimos el count exacto sin descargar todos los datos
    const { count, error } = await this.supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });

    if (error) {
      console.error('Error obteniendo usuarios', error);
    } else {
      this.totalUsers.set(count || 0);
    }
  }
}
