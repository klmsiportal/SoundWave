export interface MediaItem {
  id: number;
  title: string;
  artist: string;
  type: 'Audio' | 'Video';
  duration: number; // in seconds
  coverUrl: string;
  url: string;
  // FIX: Add optional lyrics property to enable storing lyrics on a media item.
  lyrics?: string;
}
