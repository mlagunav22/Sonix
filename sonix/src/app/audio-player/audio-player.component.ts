import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PlayerService } from '../services/player.service';

@Component({
  selector: 'app-audio-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audio-player.component.html',
  styleUrls: ['./audio-player.component.scss'],
})
export class AudioPlayerComponent {
  @ViewChild('frame') frame?: ElementRef<HTMLIFrameElement>;

  pausado = false;

  private lastId = '';
  private lastUrl: SafeResourceUrl | null = null;

  constructor(public player: PlayerService, private sanitizer: DomSanitizer) {}

  /** URL del embed; solo se recalcula cuando cambia la canción. */
  get url(): SafeResourceUrl | null {
    const id = this.player.current?.videoId;
    if (!id) return null;
    if (id !== this.lastId) {
      this.lastId = id;
      this.pausado = false;
      this.lastUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube.com/embed/${id}?autoplay=1&controls=0&loop=1&playlist=${id}&enablejsapi=1`
      );
    }
    return this.lastUrl;
  }

  alternarPausa() {
    this.pausado = !this.pausado;
    this.frame?.nativeElement.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func: this.pausado ? 'pauseVideo' : 'playVideo', args: '' }),
      '*'
    );
  }

  cerrar() {
    this.player.stop();
    this.lastId = '';
  }
}
