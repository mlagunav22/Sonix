import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Song } from '../models/song';
import { Playlist, PlaylistService } from '../services/playlist.service';
import { SongListComponent } from '../song-list/song-list.component';

@Component({
  selector: 'app-playlists',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, SongListComponent],
  templateUrl: './playlists.page.html',
  styleUrls: ['./playlists.page.scss'],
})
export class PlaylistsPage {
  nombre = '';
  abierta: string | null = null;

  constructor(public service: PlaylistService) {}

  async crear() {
    if (!this.nombre.trim()) return;
    const pl = await this.service.crear(this.nombre);
    this.nombre = '';
    this.abierta = pl.id;
  }

  alternar(pl: Playlist) {
    this.abierta = this.abierta === pl.id ? null : pl.id;
  }

  async eliminar(event: Event, pl: Playlist) {
    event.stopPropagation();
    if (this.abierta === pl.id) this.abierta = null;
    await this.service.eliminar(pl.id);
  }

  quitar(pl: Playlist, song: Song) {
    this.service.quitarCancion(pl.id, song.videoId);
  }
}
