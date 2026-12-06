import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideIonicAngular } from '@ionic/angular/standalone';

import { HomePage } from './home.page';
import { YoutubeService } from '../services/youtube.service';
import { provideFakeStorage } from '../../testing/fake-storage';

describe('HomePage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideHttpClient(), provideIonicAngular(), provideFakeStorage()],
    });
  });

  it('pide la clave de YouTube si todavía no hay ninguna', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.componentInstance.ngOnInit();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.clave')).toBeTruthy();
  });

  it('deja de pedirla cuando se guarda', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.componentInstance.ngOnInit();
    fixture.componentInstance.clave = 'mi-clave';
    await fixture.componentInstance.guardarClave();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.clave')).toBeNull();
    expect(await TestBed.inject(YoutubeService).tieneClave()).toBeTrue();
  });
});
