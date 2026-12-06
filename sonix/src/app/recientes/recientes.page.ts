import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { SongListComponent } from '../song-list/song-list.component';
import { PlayerService } from '../services/player.service';

@Component({
  selector: 'app-recientes',
  standalone: true,
  imports: [IonicModule, CommonModule, SongListComponent],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Recientes</ion-title>
        <ion-buttons slot="end" *ngIf="player.recientes.length">
          <ion-button (click)="player.clearRecientes()">Vaciar</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <app-song-list [songs]="player.recientes"></app-song-list>
      <div class="vacio" *ngIf="player.recientes.length === 0">
        <h2>Todavía no has escuchado nada</h2>
        <p>Las últimas canciones que reproduzcas aparecerán aquí.</p>
      </div>
    </ion-content>
  `,
})
export class RecientesPage {
  constructor(public player: PlayerService) {}
}
