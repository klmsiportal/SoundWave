import { Injectable, signal, OnDestroy, effect } from '@angular/core';
import { MediaItem } from '../models/media.model';

@Injectable({ providedIn: 'root' })
export class MediaService implements OnDestroy {
  private mockMedia: MediaItem[] = [
    { id: 1, title: 'Starlight Echoes', artist: 'Cosmic Dreamers', type: 'Audio', duration: 225, coverUrl: 'https://picsum.photos/seed/music1/300/300', url: '' },
    { id: 2, title: 'Ocean Depths', artist: 'AquaVibe', type: 'Audio', duration: 252, coverUrl: 'https://picsum.photos/seed/music2/300/300', url: '' },
    { id: 3, title: 'Cybernetic Pulse', artist: 'SynthWave Rider', type: 'Audio', duration: 320, coverUrl: 'https://picsum.photos/seed/music3/300/300', url: '' },
    { id: 4, title: 'Desert Mirage', artist: 'Nomad Soul', type: 'Audio', duration: 178, coverUrl: 'https://picsum.photos/seed/music4/300/300', url: '' },
    { id: 5, title: 'City Lights', artist: 'Urban Groove', type: 'Video', duration: 210, coverUrl: 'https://picsum.photos/seed/video1/300/300', url: '' },
    { id: 6, title: 'Forest Awakening', artist: 'Gaia', type: 'Audio', duration: 370, coverUrl: 'https://picsum.photos/seed/music5/300/300', url: '' },
    { id: 7, title: 'Neon Sunset Drive', artist: 'Future Retro', type: 'Video', duration: 295, coverUrl: 'https://picsum.photos/seed/video2/300/300', url: '' },
    { id: 8, title: 'Lunar Whispers', artist: 'Celestial Harmonics', type: 'Audio', duration: 195, coverUrl: 'https://picsum.photos/seed/music6/300/300', url: '' },
    { id: 9, title: 'Quantum Leap', artist: 'Dr. Time', type: 'Audio', duration: 288, coverUrl: 'https://picsum.photos/seed/music7/300/300', url: '' },
    { id: 10, title: 'Velvet Night', artist: 'Smooth Jazz Collective', type: 'Audio', duration: 345, coverUrl: 'https://picsum.photos/seed/music8/300/300', url: '' },
    { id: 11, title: 'Glacier Melt', artist: 'Arctic Soundscapes', type: 'Video', duration: 420, coverUrl: 'https://picsum.photos/seed/video3/300/300', url: '' },
    { id: 12, title: 'Lost Temple', artist: 'Ancient Echoes', type: 'Audio', duration: 215, coverUrl: 'https://picsum.photos/seed/music9/300/300', url: '' },
    { id: 13, title: 'First Contact', artist: 'Orion Arm', type: 'Audio', duration: 501, coverUrl: 'https://picsum.photos/seed/music10/300/300', url: '' },
    { id: 14, title: 'Morning Coffee', artist: 'Lofi Girl', type: 'Audio', duration: 180, coverUrl: 'https://picsum.photos/seed/music11/300/300', url: '' },
    { id: 15, title: 'Summer Haze', artist: 'The Vibe Creators', type: 'Audio', duration: 243, coverUrl: 'https://picsum.photos/seed/music12/300/300', url: '' },
    { id: 16, title: 'The Getaway', artist: 'Road Trip Anthems', type: 'Video', duration: 265, coverUrl: 'https://picsum.photos/seed/video4/300/300', url: '' },
    { id: 17, title: 'Midnight Train', artist: 'Blues Brothers Jr.', type: 'Audio', duration: 312, coverUrl: 'https://picsum.photos/seed/music13/300/300', url: '' },
    { id: 18, title: 'Forgotten Lore', artist: 'Bard\'s Tale', type: 'Audio', duration: 199, coverUrl: 'https://picsum.photos/seed/music14/300/300', url: '' },
  ];

  mediaItems = signal<MediaItem[]>(this.mockMedia);
  playQueue = signal<MediaItem[]>(this.mockMedia);
  currentTrack = signal<MediaItem | null>(null);
  
  // Playback state
  isPlaying = signal(false);
  currentTime = signal(0);
  volume = signal(0.75);
  isShuffling = signal(false);
  repeatMode = signal<'off' | 'one' | 'all'>('off');
  
  private progressInterval: any;

  constructor() {
    effect(() => {
        if (this.isPlaying()) {
            this.startProgressInterval();
        } else {
            this.stopProgressInterval();
        }
    });
  }

  ngOnDestroy() {
    this.stopProgressInterval();
  }

  playTrack(track: MediaItem, playlist: MediaItem[] = this.mediaItems()) {
    this.playQueue.set(playlist);
    this.currentTrack.set(track);
    this.isPlaying.set(true);
    this.currentTime.set(0);
  }
  
  togglePlayPause() {
    if (this.currentTrack()) {
        this.isPlaying.update(playing => !playing);
    } else if (this.playQueue().length > 0) {
        this.playTrack(this.playQueue()[0], this.playQueue());
    }
  }

  nextTrack() {
    const currentTrack = this.currentTrack();
    if (!currentTrack) return;
    
    const playlist = this.playQueue();
    if (this.isShuffling()) {
        const randomIndex = Math.floor(Math.random() * playlist.length);
        this.playTrack(playlist[randomIndex], playlist);
        return;
    }

    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
    if (currentIndex > -1) {
        const nextIndex = (currentIndex + 1) % playlist.length;
        this.playTrack(playlist[nextIndex], playlist);
    }
  }

  previousTrack() {
    const currentTrack = this.currentTrack();
    if (!currentTrack) return;

    if (this.currentTime() > 3) {
        this.currentTime.set(0);
        return;
    }

    const playlist = this.playQueue();
    const currentIndex = playlist.findIndex(t => t.id === currentTrack.id);
     if (currentIndex > -1) {
        const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
        this.playTrack(playlist[prevIndex], playlist);
    }
  }

  seek(value: number) {
    const track = this.currentTrack();
    if (track) {
        const newTime = Math.floor((value / 100) * track.duration);
        this.currentTime.set(newTime);
    }
  }

  setVolume(value: number) {
      this.volume.set(value);
  }

  toggleShuffle() {
    this.isShuffling.update(shuffling => !shuffling);
  }

  toggleRepeat() {
    this.repeatMode.update(mode => {
        if (mode === 'off') return 'all';
        if (mode === 'all') return 'one';
        return 'off';
    });
  }

  startArtistRadio(artist: string) {
    let radioQueue = this.mediaItems().filter(item => item.artist !== artist);
    // Shuffle the array
    for (let i = radioQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [radioQueue[i], radioQueue[j]] = [radioQueue[j], radioQueue[i]];
    }
    if (radioQueue.length > 0) {
        this.playTrack(radioQueue[0], radioQueue);
    }
  }

  addMedia(item: Omit<MediaItem, 'id' | 'url'>) {
    const newItem: MediaItem = {
        ...item,
        id: Date.now(),
        url: '',
        duration: Math.floor(Math.random() * 200) + 120 // random duration
    };
    this.mediaItems.update(items => [newItem, ...items]);
  }

  // FIX: Add method to update track lyrics after fetching them.
  updateTrackLyrics(trackId: number, lyrics: string) {
    this.mediaItems.update(items => 
      items.map(item => item.id === trackId ? { ...item, lyrics } : item)
    );
    this.playQueue.update(items =>
      items.map(item => item.id === trackId ? { ...item, lyrics } : item)
    );
    if (this.currentTrack()?.id === trackId) {
      this.currentTrack.update(track => track ? { ...track, lyrics } : null);
    }
  }

  private startProgressInterval() {
    this.stopProgressInterval();
    this.progressInterval = setInterval(() => {
        const track = this.currentTrack();
        if (!track) return;

        this.currentTime.update(t => {
            const newTime = t + 1;
            if (newTime >= track.duration) {
                this.handleTrackEnd();
                return 0;
            }
            return newTime;
        });
    }, 1000);
  }

  private stopProgressInterval() {
    if (this.progressInterval) {
        clearInterval(this.progressInterval);
        this.progressInterval = null;
    }
  }

  private handleTrackEnd() {
    const repeat = this.repeatMode();
    if (repeat === 'one') {
        this.currentTime.set(0);
        this.isPlaying.set(true); // Restart
    } else if (repeat === 'all') {
        this.nextTrack();
    } else {
        // 'off'
        const playlist = this.playQueue();
        const currentIndex = playlist.findIndex(t => t.id === this.currentTrack()?.id);
        if (currentIndex < playlist.length - 1) {
            this.nextTrack();
        } else {
            this.isPlaying.set(false);
            // Optionally, clear the track or just stop
            // this.currentTrack.set(null);
        }
    }
  }
}
