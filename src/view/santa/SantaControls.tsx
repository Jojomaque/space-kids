import type { SantaViewModel } from '../../viewmodel';
import { ActionButton } from '../controls';

type SantaControlsProps = { santa: SantaViewModel };

export const SantaControls = ({ santa }: SantaControlsProps) => (
  <div className="mb-2.5 flex w-full flex-wrap justify-center gap-2">
    <ActionButton variant="santa" onClick={() => santa.startStage(1)}>
      📖 Story 1: Find the North Star
    </ActionButton>
    <ActionButton variant="step" onClick={() => santa.startStage(2)}>
      🦌 Story 2: Rudolph Lights the Way
    </ActionButton>
    <ActionButton variant="play" onClick={() => santa.startStage(3)}>
      🎁 Story 3: Deliver Presents!
    </ActionButton>
    <ActionButton variant="slow" onClick={() => santa.startStage(4)}>
      🏠 Story 4: Fly Back to North Pole
    </ActionButton>
  </div>
);
