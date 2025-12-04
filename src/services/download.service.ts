import { Injectable, signal, computed } from '@angular/core';
import { MediaItem } from '../models/media.model';

const STORAGE_KEY = 'soundwave_downloads';

@Injectable({ providedIn: 'root' })
export class DownloadService {
  downloadedItems = signal<MediaItem[]>([]);
  
  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const storedItems = localStorage.getItem(STORAGE_KEY);
      if (storedItems) {
        this.downloadedItems.set(JSON.parse(storedItems));
      }
    } catch (e) {
      console.error('Error loading downloads from localStorage', e);
      this.downloadedItems.set([]);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.downloadedItems()));
    } catch (e) {
      console.error('Error saving downloads to localStorage', e);
    }
  }

  addDownload(item: MediaItem) {
    if (!this.isDownloaded(item.id)) {
      this.downloadedItems.update(items => [...items, item]);
      this.saveToStorage();
    }
  }

  removeDownload(itemId: number) {
    this.downloadedItems.update(items => items.filter(item => item.id !== itemId));
    this.saveToStorage();
  }
  
  isDownloaded(itemId: number): boolean {
    return this.downloadedItems().some(item => item.id === itemId);
  }
}
