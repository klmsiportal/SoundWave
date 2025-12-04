import { Injectable, signal } from '@angular/core';

export type ModalType = 'none' | 'upload' | 'recognition';

@Injectable({ providedIn: 'root' })
export class UiStateService {
  activeModal = signal<ModalType>('none');
}