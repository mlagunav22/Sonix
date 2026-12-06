import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';

import { AppComponent } from './app.component';
import { provideFakeStorage } from '../testing/fake-storage';

describe('AppComponent', () => {
  it('se crea con el menú lateral y el reproductor', () => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([]), provideIonicAngular(), provideFakeStorage()],
    });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('app-sidebar')).toBeTruthy();
    expect(el.querySelector('ion-router-outlet')).toBeTruthy();
  });
});
