import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, switchMap, map } from 'rxjs';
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

  private API_KEY = 'AIzaSyDkLhN3CWReYwJ1hfHbpk5Jm-n7huG7ahE';
  private SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';
  private VIDEOS_URL = 'https://www.googleapis.com/youtube/v3/videos';

  constructor(private http: HttpClient) { }

  buscarMusica(query: string): Observable<Song[]> {
    const searchParams = new HttpParams()
      .set('part', 'snippet')
      .set('q', query + ' official music video')  // Añadimos "official music video" para filtrar mejor
      .set('type', 'video')
      .set('maxResults', '10')
      .set('key', this.API_KEY);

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
          .set('key', this.API_KEY);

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
