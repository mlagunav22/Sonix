import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { YoutubeService } from './youtube.service';
import { provideFakeStorage } from '../../testing/fake-storage';

describe('YoutubeService', () => {
  let service: YoutubeService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideFakeStorage()],
    });
    service = TestBed.inject(YoutubeService);
    http = TestBed.inject(HttpTestingController);
  });

  it('indica que no hay clave hasta que se guarda una', async () => {
    expect(await service.tieneClave()).toBeFalse();
    await service.guardarClave('  mi-clave  ');
    expect(await service.tieneClave()).toBeTrue();
  });

  it('falla con SIN_CLAVE si se busca sin clave', done => {
    service.buscarMusica('lumen').subscribe({
      error: err => {
        expect(err.message).toBe('SIN_CLAVE');
        done();
      },
    });
  });

  it('busca, se queda solo con vídeos de música y los convierte en canciones', async () => {
    await service.guardarClave('clave');
    let resultado: any[] = [];
    service.buscarMusica('lumen').subscribe(r => (resultado = r));

    await new Promise(resolve => setTimeout(resolve));
    const busqueda = http.expectOne(req => req.url.includes('/search'));
    expect(busqueda.request.params.get('key')).toBe('clave');
    busqueda.flush({ items: [{ id: { videoId: 'a1' } }, { id: { videoId: 'b2' } }] });

    const videos = http.expectOne(req => req.url.includes('/videos'));
    expect(videos.request.params.get('id')).toBe('a1,b2');
    const snippet = (categoryId: string, title: string) => ({
      categoryId, title, description: '', channelTitle: 'Canal', thumbnails: { medium: { url: 'http://img/' + title } },
    });
    videos.flush({ items: [
      { id: 'a1', snippet: snippet('10', 'Canción') },
      { id: 'b2', snippet: snippet('22', 'Vlog') },
    ] });

    expect(resultado).toEqual([{ videoId: 'a1', title: 'Canción', channel: 'Canal', thumbnail: 'http://img/Canción' }]);
    http.verify();
  });
});
