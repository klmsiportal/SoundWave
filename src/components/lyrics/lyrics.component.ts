import { Component, ChangeDetectionStrategy, inject, signal, computed, effect, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { GeminiService } from '../../services/gemini.service';
import { UiStateService } from '../../services/ui-state.service';
import { MediaItem } from '../../models/media.model';

@Component({
  selector: 'app-lyrics',
  templateUrl: './lyrics.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LyricsComponent {
  mediaService = inject(MediaService);
  geminiService = inject(GeminiService);
  uiStateService = inject(UiStateService);

  @ViewChildren('lyricLine') lyricLines!: QueryList<ElementRef<HTMLParagraphElement>>;

  currentTrack = this.mediaService.currentTrack;
  currentTime = this.mediaService.currentTime;
  
  lyrics = signal<string | null>(null);
  isLoading = signal(false);
  error = signal<string | null>(null);

  lines = computed(() => this.lyrics()?.split('\n').filter(line => line.trim() !== '') ?? []);

  timePerLine = computed(() => {
    const track = this.currentTrack();
    const linesCount = this.lines().length;
    if (!track || !linesCount) return 0;
    return track.duration / linesCount;
  });

  currentLineIndex = computed(() => {
    const time = this.currentTime();
    const tpl = this.timePerLine();
    if (tpl === 0) return -1;
    const index = Math.floor(time / tpl);
    return index >= this.lines().length ? this.lines().length - 1 : index;
  });

  constructor() {
    effect((onCleanup) => {
      const track = this.currentTrack();
      if (track) {
        this.fetchLyrics(track);
      } else {
        this.lyrics.set(null);
      }
    }, { allowSignalWrites: true });

    effect(() => {
        const index = this.currentLineIndex();
        if (index > -1 && this.lyricLines) {
            const lineEl = this.lyricLines.toArray()[index];
            if (lineEl) {
                lineEl.nativeElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        }
    });
  }

  async fetchLyrics(track: MediaItem) {
    if (track.lyrics) {
        this.lyrics.set(track.lyrics);
        return;
    }
    this.isLoading.set(true);
    this.error.set(null);
    this.lyrics.set(null);
    try {
        const fetchedLyrics = await this.geminiService.fetchLyrics(track.title, track.artist);
        this.lyrics.set(fetchedLyrics);
        this.mediaService.updateTrackLyrics(track.id, fetchedLyrics);
    } catch (err: any) {
        this.error.set(err.message || 'Failed to load lyrics.');
    } finally {
        this.isLoading.set(false);
    }
  }

  close() {
    // FIX: The lyrics component seems to be a modal. Use activeModal to close it.
    this.uiStateService.activeModal.set('none');
  }
}
