import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Song } from '../models/song';

export interface Playlist {
  id: string;
  nombre: string;
  canciones: Song[];
}

const PLAYLISTS_KEY = 'playlists';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  playlists: Playlist[] = [];

  private ready: Promise<void>;

  constructor(private storage: Storage) {
    this.ready = this.load();
  }

  private async load() {
    await this.storage.create();
    this.playlists = (await this.storage.get(PLAYLISTS_KEY)) || [];
  }

  private async save() {
    await this.storage.set(PLAYLISTS_KEY, this.playlists);
  }

  async crear(nombre: string): Promise<Playlist> {
    await this.ready;
    const playlist: Playlist = { id: Date.now().toString(36), nombre: nombre.trim(), canciones: [] };
    this.playlists = [...this.playlists, playlist];
    await this.save();
    return playlist;
  }

  async eliminar(id: string) {
    await this.ready;
    this.playlists = this.playlists.filter(pl => pl.id !== id);
    await this.save();
  }

  /** Devuelve false si la canción ya estaba en la playlist. */
  async anadirCancion(id: string, song: Song): Promise<boolean> {
    await this.ready;
    const playlist = this.playlists.find(pl => pl.id === id);
    if (!playlist || playlist.canciones.some(s => s.videoId === song.videoId)) return false;
    playlist.canciones = [...playlist.canciones, song];
    await this.save();
    return true;
  }

  async quitarCancion(id: string, videoId: string) {
    await this.ready;
    const playlist = this.playlists.find(pl => pl.id === id);
    if (!playlist) return;
    playlist.canciones = playlist.canciones.filter(s => s.videoId !== videoId);
    await this.save();
  }
}
