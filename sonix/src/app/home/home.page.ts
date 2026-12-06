import { Component, OnInit } from '@angular/core';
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
export class HomePage implements OnInit {
  busqueda = '';
  resultados: Song[] = [];
  buscado = '';
  cargando = false;
  error = '';

  /** La clave de la API de YouTube se pide en la propia app y se guarda solo en este dispositivo. */
  sinClave = false;
  editandoClave = false;
  clave = '';

  constructor(private youtubeService: YoutubeService) {}

  async ngOnInit() {
    this.sinClave = !(await this.youtubeService.tieneClave());
  }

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
      error: err => {
        this.resultados = [];
        this.cargando = false;
        if (err?.message === 'SIN_CLAVE') {
          this.sinClave = true;
        } else if (err?.status === 400) {
          this.error = 'YouTube ha rechazado la clave. Revisa que sea correcta y que tenga activada la «YouTube Data API v3».';
        } else if (err?.status === 403) {
          this.error = 'YouTube no ha dejado hacer la búsqueda: puede que se haya agotado la cuota diaria o que la clave tenga restricciones.';
        } else {
          this.error = 'No se ha podido buscar ahora mismo. Comprueba tu conexión e inténtalo de nuevo.';
        }
      },
    });
  }

  async guardarClave() {
    if (!this.clave.trim()) return;
    await this.youtubeService.guardarClave(this.clave);
    this.clave = '';
    this.sinClave = false;
    this.editandoClave = false;
    this.error = '';
    if (this.busqueda.trim().length >= 2) this.buscar();
  }
}
