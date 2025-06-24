import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

export interface Playlist {
  id: string;
  nombre: string;
  canciones: any[];
}

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private _storage: Storage | null = null;
  private PLAYLISTS_KEY = 'playlists';

  playlists: Playlist[] = [];

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    // Inicializar storage
    const storage = await this.storage.create();
    this._storage = storage;
    await this.loadPlaylists();
  }

  async loadPlaylists() {
    const stored = await this._storage?.get(this.PLAYLISTS_KEY);
    this.playlists = stored || [];
  }

  async addPlaylist(playlist: Playlist) {
    this.playlists.push(playlist);
    await this._storage?.set(this.PLAYLISTS_KEY, this.playlists);
  }

  async removePlaylist(id: string) {
    this.playlists = this.playlists.filter(pl => pl.id !== id);
    await this._storage?.set(this.PLAYLISTS_KEY, this.playlists);
  }

  async getPlaylists(): Promise<Playlist[]> {
    if (!this.playlists.length) {
      await this.loadPlaylists();
    }
    return this.playlists;
  }
}
