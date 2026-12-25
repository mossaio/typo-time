import type { TREATMENTS, LAYOUTS, THEMES, MOTIONS } from './constants';

export type ColorKey = 'bg' | 'fg' | 'accent';
export type Flag = 'grad' | 'bggrad' | 'grain';
export interface Settings {
  treatment: (typeof TREATMENTS)[number][0];
  layout: (typeof LAYOUTS)[number][0];
  theme: (typeof THEMES)[number][0] | 'daytime';
  motion: (typeof MOTIONS)[number];
  font: string;
  face: 'ring' | 'minimal' | 'numeral' | 'arc';
  is24h: boolean; analog: boolean; auto: boolean; perdigit: boolean;
  grad: boolean; bggrad: boolean; grain: boolean;
  custom: Partial<Record<ColorKey, string>>;
  colors: string[];
  size: number; gap: number; tilt: number; sw: number;
}
export type Update = (patch: Partial<Settings>) => void;
