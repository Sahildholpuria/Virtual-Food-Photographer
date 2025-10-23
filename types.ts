
export enum PhotoStyle {
  RUSTIC_DARK = 'Rustic/Dark',
  BRIGHT_MODERN = 'Bright/Modern',
  SOCIAL_MEDIA = 'Social Media',
}

export interface MenuItem {
  id: string;
  name: string;
  imageUrl: string | null;
  status: 'pending' | 'generating' | 'done' | 'error';
  error?: string;
}
