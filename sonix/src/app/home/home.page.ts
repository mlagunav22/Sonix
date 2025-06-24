import { Component } from '@angular/core';
import { YoutubeService } from '../services/youtube.service';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { AudioPlayerComponent } from '../audio-player/audio-player.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonicModule, CommonModule, FormsModule, SidebarComponent, AudioPlayerComponent
  ]})
export class HomePage {
  busqueda = '';
  resultados: any[] = [];
  selectedSong: { title: string; videoId: string } | null = null;

  constructor(private youtubeService: YoutubeService) {}

  buscar() {
    if (!this.busqueda.trim()) return;

    this.youtubeService.buscarMusica(this.busqueda).subscribe(res => {
      this.resultados = res;
    });
  }

  seleccionarCancion(item: any) {
  this.selectedSong = {
    title: item.snippet.title,
    videoId: item.id.videoId  // asumiendo que tienes esto en los resultados
  };
}
}
