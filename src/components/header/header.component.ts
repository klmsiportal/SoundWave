import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirebaseService } from '../../services/firebase.service';
import { UiStateService } from '../../services/ui-state.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  firebaseService = inject(FirebaseService);
  uiStateService = inject(UiStateService);
  currentUser = this.firebaseService.currentUser;

  openUploadModal() {
    this.uiStateService.activeModal.set('upload');
  }

  logout() {
    this.firebaseService.logout();
  }
}