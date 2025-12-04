import { Component, ChangeDetectionStrategy, inject, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { MediaItem } from '../../models/media.model';
import { UiStateService } from '../../services/ui-state.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadComponent {
  mediaService = inject(MediaService);
  uiStateService = inject(UiStateService);
  uploadComplete = output<void>();

  title = signal('');
  artist = signal('');
  type = signal<'Audio' | 'Video'>('Audio');
  fileName = signal<string | null>(null);

  handleInput(field: 'title' | 'artist', event: Event) {
    const value = (event.target as HTMLInputElement).value;
    if (field === 'title') this.title.set(value);
    if (field === 'artist') this.artist.set(value);
  }
  
  handleTypeChange(newType: 'Audio' | 'Video') {
    this.type.set(newType);
  }

  handleFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
        this.fileName.set(file.name);
    }
  }

  close() {
      this.uiStateService.activeModal.set('none');
  }

  // This is a mock upload. In a real app, this would upload the file to a server or cloud storage.
  handleUpload() {
    if (!this.title() || !this.artist() || !this.fileName()) {
      alert('Please fill out all fields and select a file.');
      return;
    }
    
    const newMedia: Omit<MediaItem, 'id' | 'url'> = {
        title: this.title(),
        artist: this.artist(),
        type: this.type(),
        duration: 0, // Mock duration
        coverUrl: `https://picsum.photos/seed/${this.title()}/300/300` // Random cover art
    };

    this.mediaService.addMedia(newMedia);
    console.log('Mock upload successful:', newMedia);
    this.uploadComplete.emit();
    this.close();
  }
}