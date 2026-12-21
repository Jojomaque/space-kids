import type { SpaceViewModel, Sound } from '../../viewmodel';
import { ActionButton } from '../controls';

type SpaceControlsProps = { space: SpaceViewModel; sound: Sound };

export const SpaceControls = ({ space, sound }: SpaceControlsProps) => (
  <div className="mb-2.5 flex w-full flex-wrap justify-center gap-2">
    <ActionButton
      variant="slow"
      active={space.speedMode === 'slow'}
      onClick={() => space.setSpeed('slow')}
    >
      🐢 Super Slow
    </ActionButton>
    <ActionButton
      variant="play"
      active={space.speedMode === 'normal'}
      onClick={() => space.setSpeed('normal')}
    >
      ▶️ Play
    </ActionButton>
    <ActionButton
      variant="play"
      active={space.speedMode === 'pause'}
      onClick={() => space.setSpeed('pause')}
    >
      ⏸️ Pause
    </ActionButton>
    <ActionButton variant="step" onClick={space.stepForward}>
      👣 Push 1 Step
    </ActionButton>
    <ActionButton variant="zoom" onClick={() => space.setView('closeup')}>
      🔍 Zoom In on Earth
    </ActionButton>
    <ActionButton variant="zoom" onClick={() => space.setView('orbit')}>
      🌍 Earth &amp; Moon
    </ActionButton>
    <ActionButton variant="solar" onClick={() => space.setView('solar')}>
      🪐 Solar System
    </ActionButton>
    <ActionButton variant="eclipse" onClick={space.triggerEclipse}>
      🌑 Line Up Eclipse
    </ActionButton>
    <ActionButton variant="sound" onClick={sound.toggleSound}>
      {sound.soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF'}
    </ActionButton>
  </div>
);
