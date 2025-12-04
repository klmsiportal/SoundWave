import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { MediaListComponent } from '../media-list/media-list.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [CommonModule, MediaListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  mediaService = inject(MediaService);
  mediaItems = this.mediaService.mediaItems;
}