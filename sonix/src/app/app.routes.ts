import { Routes } from '@angular/router';
import { SongDetailComponent } from './song-detail/song-detail.component';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  { path: 'song/:id', component: SongDetailComponent },
];
