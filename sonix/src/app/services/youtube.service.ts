import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, from, of, switchMap, map, throwError } from 'rxjs';
import { Storage } from '@ionic/storage-angular';
import { Song } from '../models/song';

interface YouTubeSearchResponse {
  items: Array<{
    id: { videoId: string };
    snippet: {
      title: string;
      description: string;
      thumbnails: { medium: { url: string } };
      channelTitle: string;
    };
  }>;
}

interface YouTubeVideosResponse {
  items: Array<{
    id: string;
    snippet: {
      categoryId: string;
      title: string;
      description: string;
      thumbnails: { medium: { url: string } };
      channelTitle: string;
    };
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class YoutubeService {

  private readonly KEY_STORAGE = 'youtubeApiKey';
  private apiKey = '';
  private ready: Promise<void>;
  private SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';
  private VIDEOS_URL = 'https://www.googleapis.com/youtube/v3/videos';

  constructor(private http: HttpClient, private storage: Storage) {
    this.ready = this.cargarClave();
  }

  private async cargarClave() {
    await this.storage.create();
    this.apiKey = (await this.storage.get(this.KEY_STORAGE)) || '';
  }

  /** Espera a que se haya leído la clave guardada y dice si hay una. */
  async tieneClave(): Promise<boolean> {
    await this.ready;
    return !!this.apiKey;
  }

  async guardarClave(clave: string) {
    await this.ready;
    this.apiKey = clave.trim();
    await this.storage.set(this.KEY_STORAGE, this.apiKey);
  }

  buscarMusica(query: string): Observable<Song[]> {
    return from(this.ready).pipe(
      switchMap(() => this.apiKey ? this.buscar(query) : throwError(() => new Error('SIN_CLAVE')))
    );
  }

  private buscar(query: string): Observable<Song[]> {
    const searchParams = new HttpParams()
      .set('part', 'snippet')
      .set('q', query + ' official music video')  // Añadimos "official music video" para filtrar mejor
      .set('type', 'video')
      .set('maxResults', '10')
      .set('key', this.apiKey);

    // 1) Hacemos la búsqueda de videos
    return this.http.get<YouTubeSearchResponse>(this.SEARCH_URL, { params: searchParams }).pipe(
      switchMap(searchResponse => {
        const videoIds = searchResponse.items.map(item => item.id.videoId).join(',');

        if (!videoIds) {
          // Si no hay resultados, devolvemos array vacío
          return of<Song[]>([]);
        }

        // 2) Obtenemos detalles de esos videos para filtrar por categoría música (categoryId === '10')
        const videosParams = new HttpParams()
          .set('part', 'snippet')
          .set('id', videoIds)
          .set('key', this.apiKey);

        return this.http.get<YouTubeVideosResponse>(this.VIDEOS_URL, { params: videosParams }).pipe(
          map(videosResponse =>
            videosResponse.items
              .filter(video => video.snippet.categoryId === '10')
              .map(video => ({
                videoId: video.id,
                title: video.snippet.title,
                channel: video.snippet.channelTitle,
                thumbnail: video.snippet.thumbnails.medium.url,
              }))
          )
        );
      })
    );
  }
}
