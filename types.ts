
export type Genre = 'Pop' | 'Rock' | 'Hip-hop' | 'R&B' | 'Ballad' | 'Trot' | 'K-Pop' | 'EDM' | 'Folk';
export type Mood = 'Happy' | 'Melancholy' | 'Aggressive' | 'Romantic' | 'Energetic' | 'Dreamy' | 'Dark';
export type Language = 
  | 'Korean' 
  | 'English' 
  | 'Japanese' 
  | 'English + Korean' 
  | 'English + Korean + Japanese' 
  | 'Japanese + English' 
  | 'Korean + Japanese';

export interface LyricRequest {
  genre: Genre;
  mood: Mood;
  topic: string;
  language: Language;
  artistStyle?: string;
}

export interface LyricPart {
  type: 'Verse' | 'Chorus' | 'Bridge' | 'Intro' | 'Outro' | 'Pre-Chorus';
  content: string;
  chords: string; // Recommended chord progression for this part
}

export interface MusicalAdvice {
  melodyDescription: string;
  instrumentalStyle: string;
  referenceTracks: string[];
}

export interface LyricResponse {
  title: string;
  parts: LyricPart[];
  explanation?: string;
  musicalAdvice: MusicalAdvice;
}
