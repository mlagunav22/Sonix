import { TestBed } from '@angular/core/testing';

import { PlaylistService } from './playlist.service';
import { Song } from '../models/song';
import { provideFakeStorage } from '../../testing/fake-storage';

const cancion = (id: string): Song => ({ videoId: id, title: 'T' + id, channel: 'C', thumbnail: '' });

describe('PlaylistService', () => {
  let service: PlaylistService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideFakeStorage()] });
    service = TestBed.inject(PlaylistService);
  });

  it('crea playlists con el nombre recortado', async () => {
    const pl = await service.crear('  Estudio ');
    expect(pl.nombre).toBe('Estudio');
    expect(service.playlists.length).toBe(1);
  });

  it('añade canciones sin duplicarlas', async () => {
    const pl = await service.crear('Mix');
    expect(await service.anadirCancion(pl.id, cancion('a'))).toBeTrue();
    expect(await service.anadirCancion(pl.id, cancion('a'))).toBeFalse();
    expect(service.playlists[0].canciones.length).toBe(1);
  });

  it('quita canciones y elimina playlists', async () => {
    const pl = await service.crear('Mix');
    await service.anadirCancion(pl.id, cancion('a'));
    await service.quitarCancion(pl.id, 'a');
    expect(service.playlists[0].canciones.length).toBe(0);
    await service.eliminar(pl.id);
    expect(service.playlists.length).toBe(0);
  });
});
