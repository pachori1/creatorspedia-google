export enum Genre {
  STANDUP = 'Standup Comedy',
  PODCASTERS = 'Podcasters',
  VLOGGERS = 'Vloggers',
  FITNESS = 'Fitness and Health',
  CRITIQUES = 'Critiqueshub',
  COOKING = 'Cooking'
}

export interface Creator {
  id: string;
  rank: number;
  name: string;
  handle: string;
  genre: Genre;
  subscribers: string; // Stored as string for display e.g. "45M"
  bio: string;
  bestContent: string;
  youtubeLink: string;
  instagramLink?: string;
  avatarSeed: number; // For generating consistent placeholder images
  trending?: boolean;
}

export interface MoodResponse {
  suggestion: string;
  creatorId: string | null;
  reason: string;
}
