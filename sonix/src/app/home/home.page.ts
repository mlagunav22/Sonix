import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Song } from '../models/song';
import { YoutubeService } from '../services/youtube.service';
import { SongListComponent } from '../song-list/song-list.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, SongListComponent]
})
export class HomePage {
  busqueda = '';
  resultados: Song[] = [];
  buscado = '';
  cargando = false;
  error = '';

  constructor(private youtubeService: YoutubeService) {}

  buscar() {
    const termino = this.busqueda.trim();
    if (termino.length < 2) {
      this.resultados = [];
      this.buscado = '';
      this.error = '';
      return;
    }

    this.cargando = true;
    this.error = '';
    this.youtubeService.buscarMusica(termino).subscribe({
      next: res => {
        this.resultados = res;
        this.buscado = termino;
        this.cargando = false;
      },
      error: () => {
        this.resultados = [];
        this.error = 'No se ha podido buscar ahora mismo. Puede que se haya agotado la cuota diaria de YouTube; prueba de nuevo más tarde.';
        this.cargando = false;
      },
    });
  }
}
