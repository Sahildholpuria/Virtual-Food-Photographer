
import { PhotoStyle } from './types';

export const PHOTO_STYLE_OPTIONS: PhotoStyle[] = [
  PhotoStyle.RUSTIC_DARK,
  PhotoStyle.BRIGHT_MODERN,
  PhotoStyle.SOCIAL_MEDIA,
];

export const STYLE_PROMPTS: Record<PhotoStyle, string> = {
  [PhotoStyle.RUSTIC_DARK]: 'moody lighting, dark wood background, rustic, dramatic shadows, farm-to-table aesthetic, chiaroscuro effect, professional food photography, appetizing, hyperrealistic, high detail',
  [PhotoStyle.BRIGHT_MODERN]: 'bright and airy, clean white or light grey background, minimalist, soft natural light, modern clean plating, high key photography, professional food photography, appetizing, hyperrealistic, high detail',
  [PhotoStyle.SOCIAL_MEDIA]: 'top-down flat lay, bird\'s eye view, vibrant colors, popular on social media, on a stylish surface like marble or a colorful placemat, professional food photography, appetizing, hyperrealistic, high detail',
};
