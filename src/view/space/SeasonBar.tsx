import type { Season } from '../../model';
import { ActionButton } from '../controls';

type SeasonBarProps = { onJump: (season: Season) => void };

export const SeasonBar = ({ onJump }: SeasonBarProps) => (
  <div className="mb-2.5 flex w-full flex-wrap items-center justify-center gap-2 rounded-[20px] bg-white/8 p-2.5">
    <strong>Jump to Season:</strong>
    <ActionButton variant="season" onClick={() => onJump('spring')}>
      🌸 Spring
    </ActionButton>
    <ActionButton variant="season" onClick={() => onJump('summer')}>
      ☀️ Summer
    </ActionButton>
    <ActionButton variant="season" onClick={() => onJump('autumn')}>
      🍂 Autumn
    </ActionButton>
    <ActionButton variant="season" onClick={() => onJump('winter')}>
      ❄️ Winter
    </ActionButton>
  </div>
);
