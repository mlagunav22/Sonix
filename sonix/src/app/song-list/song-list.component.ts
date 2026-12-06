import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AlertController, IonicModule, ActionSheetController, ToastController } from '@ionic/angular';
import { Song } from '../models/song';
import { FavoritesService } from '../services/favorites.service';
import { PlayerService } from '../services/player.service';
import { PlaylistService } from '../services/playlist.service';

@Component({
  selector: 'app-song-list',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './song-list.component.html',
  styleUrls: ['./song-list.component.scss'],
})
export class SongListComponent {
  @Input() songs: Song[] = [];
  /** Muestra el botón de quitar (se usa dentro de una playlist). */
  @Input() removable = false;
  @Output() remove = new EventEmitter<Song>();

  constructor(
    public player: PlayerService,
    public favs: FavoritesService,
    private playlists: PlaylistService,
    private actionSheet: ActionSheetController,
    private alert: AlertController,
    private toast: ToastController,
  ) {}

  trackById(_: number, song: Song) {
    return song.videoId;
  }

  async toggleFav(event: Event, song: Song) {
    event.stopPropagation();
    const ahoraEs = await this.favs.toggle(song);
    this.avisar(ahoraEs ? 'Añadida a favoritos' : 'Quitada de favoritos');
  }

  async anadirAPlaylist(event: Event, song: Song) {
    event.stopPropagation();
    if (!this.playlists.playlists.length) {
      await this.pedirNombreYAnadir(song);
      return;
    }
    const sheet = await this.actionSheet.create({
      header: 'Añadir a playlist',
      buttons: [
        ...this.playlists.playlists.map(pl => ({
          text: pl.nombre,
          handler: () => { this.anadir(pl.id, pl.nombre, song); },
        })),
        { text: 'Nueva playlist…', handler: () => { this.pedirNombreYAnadir(song); } },
        { text: 'Cancelar', role: 'cancel' },
      ],
    });
    await sheet.present();
  }

  quitar(event: Event, song: Song) {
    event.stopPropagation();
    this.remove.emit(song);
  }

  private async anadir(id: string, nombre: string, song: Song) {
    const added = await this.playlists.anadirCancion(id, song);
    this.avisar(added ? `Añadida a «${nombre}»` : `Ya estaba en «${nombre}»`);
  }

  private async pedirNombreYAnadir(song: Song) {
    const alert = await this.alert.create({
      header: 'Nueva playlist',
      inputs: [{ name: 'nombre', type: 'text', placeholder: 'Nombre de la playlist' }],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Crear y añadir',
          handler: async (data) => {
            const nombre = (data?.nombre || '').trim();
            if (!nombre) return false;
            const pl = await this.playlists.crear(nombre);
            await this.anadir(pl.id, pl.nombre, song);
            return true;
          },
        },
      ],
    });
    await alert.present();
  }

  private async avisar(message: string) {
    const t = await this.toast.create({ message, duration: 1800, position: 'top' });
    await t.present();
  }
}
