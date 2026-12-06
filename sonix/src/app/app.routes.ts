import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'favoritos',
    loadComponent: () => import('./favoritos/favoritos.page').then((m) => m.FavoritosPage),
  },
  {
    path: 'recientes',
    loadComponent: () => import('./recientes/recientes.page').then((m) => m.RecientesPage),
  },
  {
    path: 'playlists',
    loadComponent: () => import('./playlists/playlists.page').then((m) => m.PlaylistsPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  { path: '**', redirectTo: 'home' },
];
