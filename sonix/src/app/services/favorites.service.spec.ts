import { TestBed } from '@angular/core/testing';

import { FavoritesService } from './favorites.service';
import { Song } from '../models/song';
import { provideFakeStorage } from '../../testing/fake-storage';

const cancion = (id: string): Song => ({ videoId: id, title: 'T' + id, channel: 'C', thumbnail: '' });

describe('FavoritesService', () => {
  let service: FavoritesService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideFakeStorage()] });
    service = TestBed.inject(FavoritesService);
  });

  it('añade y quita favoritos', async () => {
    expect(await service.toggle(cancion('a'))).toBeTrue();
    expect(service.isFav('a')).toBeTrue();
    expect(await service.toggle(cancion('a'))).toBeFalse();
    expect(service.isFav('a')).toBeFalse();
  });

  it('pone la última añadida la primera', async () => {
    await service.toggle(cancion('a'));
    await service.toggle(cancion('b'));
    expect(service.favoritos.map(s => s.videoId)).toEqual(['b', 'a']);
  });
});
