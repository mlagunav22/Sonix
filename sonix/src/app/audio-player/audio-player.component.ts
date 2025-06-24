import { CommonModule } from '@angular/common';
import { Component, OnInit, Input, OnChanges, SimpleChanges  } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-audio-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audio-player.component.html',
  styleUrls: ['./audio-player.component.scss'],
})
export class AudioPlayerComponent {
@Input() title: string = '';
  @Input() videoId: string = '';

  sanitizedUrl: any;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['videoId'] && this.videoId) {
      this.sanitizedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube.com/embed/${this.videoId}?autoplay=1&controls=0&mute=0&loop=1&playlist=${this.videoId}`
      );
    }
  }
}
