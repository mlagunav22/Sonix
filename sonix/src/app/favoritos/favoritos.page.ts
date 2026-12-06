import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { SongListComponent } from '../song-list/song-list.component';
import { FavoritesService } from '../services/favorites.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [IonicModule, CommonModule, SongListComponent],
  template: `
    <ion-header>
      <ion-toolbar><ion-title>Favoritos</ion-title></ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <app-song-list [songs]="favs.favoritos"></app-song-list>
      <div class="vacio" *ngIf="favs.favoritos.length === 0">
        <h2>Aún no tienes favoritos</h2>
        <p>Pulsa el corazón en cualquier canción para guardarla aquí.</p>
      </div>
    </ion-content>
  `,
})
export class FavoritosPage {
  constructor(public favs: FavoritesService) {}
}
