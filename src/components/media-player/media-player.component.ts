import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';

@Component({
  selector: 'app-media-player',
  templateUrl: './media-player.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaPlayerComponent {
  mediaService = inject(MediaService);

  currentTrack = this.mediaService.currentTrack;
  isPlaying = this.mediaService.isPlaying;
  currentTime = this.mediaService.currentTime;
  volume = this.mediaService.volume;
  isShuffling = this.mediaService.isShuffling;
  repeatMode = this.mediaService.repeatMode;

  progress = computed(() => {
    const track = this.currentTrack();
    const time = this.currentTime();
    if (!track || track.duration === 0) return 0;
    return (time / track.duration) * 100;
  });
  
  formattedCurrentTime = computed(() => this.formatTime(this.currentTime()));
  formattedDuration = computed(() => {
    const track = this.currentTrack();
    return track ? this.formatTime(track.duration) : '0:00';
  });

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  onProgressClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const width = target.clientWidth;
    const percentage = (x / width) * 100;
    this.mediaService.seek(percentage);
  }

  onVolumeChange(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value);
    this.mediaService.setVolume(value);
  }

  togglePlayPause() { this.mediaService.togglePlayPause(); }
  nextTrack() { this.mediaService.nextTrack(); }
  previousTrack() { this.mediaService.previousTrack(); }
  toggleShuffle() { this.mediaService.toggleShuffle(); }
  toggleRepeat() { this.mediaService.toggleRepeat(); }
}