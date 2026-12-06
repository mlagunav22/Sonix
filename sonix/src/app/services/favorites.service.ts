import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Song } from '../models/song';

const FAVORITES_KEY = 'favoritos';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  favoritos: Song[] = [];

  private ready: Promise<void>;

  constructor(private storage: Storage) {
    this.ready = this.load();
  }

  private async load() {
    await this.storage.create();
    this.favoritos = (await this.storage.get(FAVORITES_KEY)) || [];
  }

  isFav(videoId: string): boolean {
    return this.favoritos.some(s => s.videoId === videoId);
  }

  /** Añade o quita la canción. Devuelve true si ha quedado como favorita. */
  async toggle(song: Song): Promise<boolean> {
    await this.ready;
    const yaEra = this.isFav(song.videoId);
    this.favoritos = yaEra
      ? this.favoritos.filter(s => s.videoId !== song.videoId)
      : [song, ...this.favoritos];
    await this.storage.set(FAVORITES_KEY, this.favoritos);
    return !yaEra;
  }
}
