import { Component, ChangeDetectionStrategy, output, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiStateService } from '../../services/ui-state.service';

type ActivePage = 'home' | 'search' | 'library' | 'downloads';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  uiStateService = inject(UiStateService);
  activePage = input.required<ActivePage>();
  pageChange = output<ActivePage>();

  mockPlaylists = [
    'Chill Vibes', 'Workout Hits', '80s Throwback', 'Lofi Focus',
    'Indie Discovery', 'Rock Anthems', 'Coding Session', 'Late Night Jazz'
  ];

  setPage(page: ActivePage) {
    this.pageChange.emit(page);
  }

  openRecognition() {
    this.uiStateService.activeModal.set('recognition');
  }
}