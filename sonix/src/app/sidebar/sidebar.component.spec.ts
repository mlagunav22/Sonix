import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';

import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  it('muestra las cuatro secciones', () => {
    TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [provideRouter([]), provideIonicAngular()],
    });
    const fixture = TestBed.createComponent(SidebarComponent);
    fixture.detectChanges();
    const etiquetas = Array.from(fixture.nativeElement.querySelectorAll('ion-item ion-label')).map(
      (l: any) => l.textContent.trim()
    );
    expect(etiquetas).toEqual(['Buscar', 'Playlists', 'Recientes', 'Favoritos']);
  });
});
