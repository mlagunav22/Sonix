import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Song } from '../models/song';

const RECENTS_KEY = 'recientes';
const MAX_RECENTS = 25;

/** Estado del reproductor: vive en la app entera, así la música no se corta al cambiar de página. */
@Injectable({ providedIn: 'root' })
export class PlayerService {
  current: Song | null = null;
  recientes: Song[] = [];

  private ready: Promise<void>;

  constructor(private storage: Storage) {
    this.ready = this.load();
  }

  private async load() {
    await this.storage.create();
    this.recientes = (await this.storage.get(RECENTS_KEY)) || [];
  }

  async play(song: Song) {
    this.current = song;
    await this.ready;
    this.recientes = [song, ...this.recientes.filter(s => s.videoId !== song.videoId)].slice(0, MAX_RECENTS);
    await this.storage.set(RECENTS_KEY, this.recientes);
  }

  stop() {
    this.current = null;
  }

  async clearRecientes() {
    await this.ready;
    this.recientes = [];
    await this.storage.set(RECENTS_KEY, this.recientes);
  }
}
