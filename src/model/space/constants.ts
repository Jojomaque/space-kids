import { PlanetSchema, type Season, type SpeedMode, type SpeedRates, type ViewMode } from './types';

export const TILT_RAD = (23.4 * Math.PI) / 180;

export const INITIAL_MOON_ANGLE = 0.8;
export const SEASON_MOON_OFFSET = 0.9;

export const PLANET_TEMPLATES = PlanetSchema.array().parse([
  { name: 'Mercury', dist: 0.16, r: 4, color: '#9ca3af', speed: 2.4, angle: 0.3 },
  { name: 'Venus', dist: 0.24, r: 6, color: '#fcd34d', speed: 1.6, angle: 2.1 },
  { name: 'Earth', dist: 0.33, r: 7, color: '#3b82f6', speed: 1.0, angle: 0.0, isEarth: true },
  { name: 'Mars', dist: 0.42, r: 5.5, color: '#ef4444', speed: 0.75, angle: 4.0 },
  { name: 'Jupiter', dist: 0.56, r: 14, color: '#f59e0b', speed: 0.42, angle: 1.2 },
  { name: 'Saturn', dist: 0.7, r: 12, color: '#fde047', speed: 0.3, angle: 5.1, hasRing: true },
  { name: 'Uranus', dist: 0.83, r: 9, color: '#67e8f9', speed: 0.2, angle: 3.3 },
  { name: 'Neptune', dist: 0.94, r: 9, color: '#6366f1', speed: 0.14, angle: 0.7 },
]);

export const SPEED_RATES: Record<SpeedMode, SpeedRates> = {
  slow: { orbit: 0.0022, spin: 0.025, moon: 0.022 },
  normal: { orbit: 0.006, spin: 0.065, moon: 0.055 },
  pause: { orbit: 0, spin: 0, moon: 0 },
};

export const STEP_ADVANCE: SpeedRates = { orbit: 0.08, spin: 1.05, moon: 0.35 };

export const SEASON_ORBIT_ANGLES: Record<Season, number> = {
  winter: 0,
  spring: Math.PI * 0.5,
  summer: Math.PI,
  autumn: Math.PI * 1.5,
};

export const SPACE_INITIAL_CAPTION =
  'Look! Earth spins on its tilted stick for Day & Night, while the Moon follows Earth everywhere!';

export const PAUSE_CAPTION = '⏸️ Paused! Find the Morning Bird 🐦 and Sleepy Owl 🦉!';

export const SPEED_CAPTIONS: Record<SpeedMode, string> = {
  slow: '🌍 Watch Earth spin on its tilted stick while the Moon follows along!',
  normal: '🌍 Watch Earth spin on its tilted stick while the Moon follows along!',
  pause: PAUSE_CAPTION,
};

export const VIEW_CAPTIONS: Record<ViewMode, string> = {
  closeup: '🔍 Close-Up! Watch the beach house spin through Day, Night, and High Tides!',
  solar: '🪐 Solar System Zoom-Out! All 8 planets orbit our Sun!',
  orbit: '🌍 Earth & Moon View! See how the Moon follows Earth!',
};

export const SEASON_CAPTIONS: Record<Season, string> = {
  summer: '☀️ Summer in the North! Earth leans TOWARD the Sun!',
  winter: '❄️ Winter in the North! Earth leans AWAY from the Sun!',
  spring: '🌸 Spring! Day and night are shared equally!',
  autumn: '🍂 Autumn! Day and night are shared equally!',
};

export const ECLIPSE_CAPTION =
  '🌑 Eclipse Line-Up! The Moon stepped right between the Sun and Earth!';
