import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiStateService } from '../../services/ui-state.service';
import { MediaService } from '../../services/media.service';
import { MediaItem } from '../../models/media.model';

type RecognitionState = 'listening' | 'identifying' | 'found' | 'failed';

@Component({
  selector: 'app-recognition',
  templateUrl: './recognition.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecognitionComponent implements OnInit {
  uiStateService = inject(UiStateService);
  mediaService = inject(MediaService);

  state = signal<RecognitionState>('listening');
  foundTrack = signal<MediaItem | null>(null);
  suggestions = signal<MediaItem[]>([]);

  ngOnInit() {
    this.startRecognition();
  }

  startRecognition() {
    this.state.set('listening');
    // Simulate listening for 3 seconds
    setTimeout(() => {
        this.state.set('identifying');
        // Simulate identifying for 1.5 seconds
        setTimeout(() => this.identifyRandomSong(), 1500);
    }, 3000);
  }

  identifyRandomSong() {
    const allItems = this.mediaService.mediaItems();
    if (allItems.length === 0) {
        this.state.set('failed');
        return;
    }

    const randomIndex = Math.floor(Math.random() * allItems.length);
    const identifiedTrack = allItems[randomIndex];
    this.foundTrack.set(identifiedTrack);

    const otherSongs = allItems.filter(item => item.id !== identifiedTrack.id);
    const randomSuggestions = [];
    for (let i = 0; i < 3 && otherSongs.length > 0; i++) {
        const suggestionIndex = Math.floor(Math.random() * otherSongs.length);
        randomSuggestions.push(otherSongs.splice(suggestionIndex, 1)[0]);
    }
    this.suggestions.set(randomSuggestions);
    this.state.set('found');
  }
  
  play(track: MediaItem) {
    this.mediaService.playTrack(track);
    this.close();
  }

  close() {
    this.uiStateService.activeModal.set('none');
  }
}
