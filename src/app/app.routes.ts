import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Home } from './pages/home/home';
import { MyList } from './pages/my-list/my-list';
import { Admin } from './pages/admin/admin';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';
import { NotFound } from './pages/not-found/not-found';
import {MovieDetail} from './pages/movie-detail/movie-detail';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'mi-lista', component: MyList, canActivate: [authGuard] },
  { path: 'admin', component: Admin, canActivate: [authGuard, roleGuard] },
  { path: 'detalle/:id', component: MovieDetail, canActivate: [authGuard] },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: NotFound }
];
