import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { MediaListComponent } from '../media-list/media-list.component';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  imports: [CommonModule, MediaListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent {
  mediaService = inject(MediaService);
  searchQuery = signal('');

  filteredItems = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) {
      return this.mediaService.mediaItems();
    }
    return this.mediaService.mediaItems().filter(
      item => 
        item.title.toLowerCase().includes(query) || 
        item.artist.toLowerCase().includes(query)
    );
  });

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }
}