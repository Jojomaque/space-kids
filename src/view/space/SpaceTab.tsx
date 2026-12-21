import { SPACE_QUESTIONS, type Star } from '../../model';
import type { QuizViewModel, Sound, SpaceViewModel } from '../../viewmodel';
import { CanvasStage, type CanvasDeps } from '../canvas';
import { drawSpaceFrame } from '../canvas/space';
import { ScreenHeader } from '../layout';
import { QuizSection } from '../quiz';
import { SeasonBar } from './SeasonBar';
import { SpaceControls } from './SpaceControls';

type SpaceTabProps = {
  space: SpaceViewModel;
  sound: Sound;
  quiz: QuizViewModel;
  stars: readonly Star[];
  canvasDeps?: CanvasDeps;
};

export const SpaceTab = ({ space, sound, quiz, stars, canvasDeps }: SpaceTabProps) => (
  <div className="flex w-full max-w-[900px] flex-col items-center">
    <ScreenHeader title="🌞 Earth, Sun & Moon Storybook Explorer 🌍🌙" caption={space.caption} />
    <CanvasStage
      label="Animation of Earth, the Moon and the Sun"
      deps={canvasDeps}
      onFrame={(ctx, width, height, time) => {
        space.tick();
        if (space.simulation.current) {
          drawSpaceFrame(ctx, width, height, time, space.simulation.current, stars);
        }
      }}
    />
    <SpaceControls space={space} sound={sound} />
    <SeasonBar onJump={space.jumpSeason} />
    <QuizSection
      title="🌟 Play the Space Picture Quiz! 🌟"
      questions={SPACE_QUESTIONS}
      quiz={quiz}
    />
  </div>
);
