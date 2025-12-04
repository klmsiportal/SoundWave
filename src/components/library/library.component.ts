import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { MediaListComponent } from '../media-list/media-list.component';

@Component({
  selector: 'app-library',
  templateUrl: './library.component.html',
  imports: [CommonModule, MediaListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LibraryComponent {
  mediaService = inject(MediaService);
  // For this demo, the library just shows all available media.
  // In a real app, this would be user-specific data.
  mediaItems = this.mediaService.mediaItems;
}