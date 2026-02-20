export interface UserMovie {
  id?: string;
  user_id?: string;
  movie_id: number;
  title: string;
  poster_path: string;
  status: 'visto' | 'pendiente';
  created_at?: string;
}
