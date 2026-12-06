import { TestBed } from '@angular/core/testing';

import { AudioPlayerComponent } from './audio-player.component';
import { PlayerService } from '../services/player.service';
import { provideFakeStorage } from '../../testing/fake-storage';

describe('AudioPlayerComponent', () => {
  const cancion = { videoId: 'abc123', title: 'Mi canción', channel: 'Canal', thumbnail: '' };

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AudioPlayerComponent], providers: [provideFakeStorage()] });
  });

  it('no muestra nada si no suena ninguna canción', () => {
    const fixture = TestBed.createComponent(AudioPlayerComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.player-container')).toBeNull();
  });

  it('muestra el título cuando se reproduce una canción y se oculta al cerrar', async () => {
    const fixture = TestBed.createComponent(AudioPlayerComponent);
    await TestBed.inject(PlayerService).play(cancion);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.title').textContent).toContain('Mi canción');

    fixture.componentInstance.cerrar();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.player-container')).toBeNull();
  });

  it('guarda la canción en recientes sin duplicarla', async () => {
    const player = TestBed.inject(PlayerService);
    await player.play(cancion);
    await player.play(cancion);
    expect(player.recientes.length).toBe(1);
  });
});
