import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderComponent } from './components/header/header.component';
import { MediaPlayerComponent } from './components/media-player/media-player.component';
import { LoginComponent } from './components/login/login.component';
import { UploadComponent } from './components/upload/upload.component';
import { FirebaseService } from './services/firebase.service';
import { MediaService } from './services/media.service';
import { UiStateService } from './services/ui-state.service';
import { DownloadService } from './services/download.service';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HomeComponent } from './components/home/home.component';
import { SearchComponent } from './components/search/search.component';
import { LibraryComponent } from './components/library/library.component';
import { DownloadsComponent } from './components/downloads/downloads.component';
import { RecognitionComponent } from './components/recognition/recognition.component';


type ActivePage = 'home' | 'search' | 'library' | 'downloads';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [
    CommonModule,
    HeaderComponent,
    MediaPlayerComponent,
    LoginComponent,
    UploadComponent,
    SidebarComponent,
    HomeComponent,
    SearchComponent,
    LibraryComponent,
    DownloadsComponent,
    RecognitionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  firebaseService = inject(FirebaseService);
  uiStateService = inject(UiStateService);
  
  currentUser = this.firebaseService.currentUser;
  activeModal = this.uiStateService.activeModal;
  
  activePage = signal<ActivePage>('home');

  handlePageChange(page: ActivePage) {
    this.activePage.set(page);
  }
}