import type { SantaStage } from './types';

export const SNOWFLAKE_COUNT = 45;
export const PROGRESS_STEP = 0.0035;
export const SNOW_FALL_RATE = 0.003;

export const SANTA_INITIAL_CAPTION =
  "Earth's tilted North Pole points straight at Polaris—the North Star! Follow Rudolph's glowing red nose toward the North Star!";

export const STAGE_CAPTIONS: Record<SantaStage, string> = {
  1: "📖 1. Look up! Earth's tilted North Pole points straight at the bright North Star (Polaris) so it never gets lost!",
  2: "🦌 2. Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen & Rudolph follow the North Star's beam!",
  3: '🎁 3. Ho, ho, ho! Flying over sleeping houses on the dark nighttime side of Earth to drop presents!',
  4: '🏠 4. All presents delivered! Rudolph steers straight toward the North Star back home to the North Pole!',
};
