import { Component, ChangeDetectionStrategy, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { DownloadService } from '../../services/download.service';
import { MediaItem } from '../../models/media.model';

@Component({
  selector: 'app-media-list',
  templateUrl: './media-list.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaListComponent {
  mediaService = inject(MediaService);
  downloadService = inject(DownloadService);
  items = input.required<MediaItem[]>();
  
  currentTrack = this.mediaService.currentTrack;
  isPlaying = this.mediaService.isPlaying;
  activeMenu = signal<number | null>(null);

  play(track: MediaItem) {
    if (this.currentTrack()?.id === track.id) {
        this.mediaService.togglePlayPause();
    } else {
        this.mediaService.playTrack(track, this.items());
    }
  }

  toggleMenu(itemId: number, event: MouseEvent) {
    event.stopPropagation();
    this.activeMenu.update(current => current === itemId ? null : itemId);
  }

  toggleDownload(item: MediaItem, event: MouseEvent) {
    event.stopPropagation();
    if (this.downloadService.isDownloaded(item.id)) {
        this.downloadService.removeDownload(item.id);
    } else {
        this.downloadService.addDownload(item);
    }
    this.activeMenu.set(null);
  }
  
  startRadio(item: MediaItem, event: MouseEvent) {
    event.stopPropagation();
    this.mediaService.startArtistRadio(item.artist);
    this.activeMenu.set(null);
  }

  share(platform: 'twitter' | 'facebook', item: MediaItem, event: MouseEvent) {
    event.stopPropagation();
    const text = encodeURIComponent(`Check out "${item.title}" by ${item.artist} on SoundWave!`);
    const url = "https://soundwave.example.com"; // Placeholder URL
    let shareUrl = '';

    if (platform === 'twitter') {
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    } else if (platform === 'facebook') {
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
    this.activeMenu.set(null);
  }
}