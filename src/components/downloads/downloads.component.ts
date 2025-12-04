import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DownloadService } from '../../services/download.service';
import { MediaListComponent } from '../media-list/media-list.component';

@Component({
  selector: 'app-downloads',
  templateUrl: './downloads.component.html',
  imports: [CommonModule, MediaListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadsComponent {
  downloadService = inject(DownloadService);
  downloadedItems = this.downloadService.downloadedItems;
}
