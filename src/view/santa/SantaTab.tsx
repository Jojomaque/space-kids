import { SANTA_QUESTIONS, type Star } from '../../model';
import type { QuizViewModel, SantaViewModel } from '../../viewmodel';
import { CanvasStage, type CanvasDeps } from '../canvas';
import { drawSantaFrame } from '../canvas/santa';
import { ScreenHeader } from '../layout';
import { QuizSection } from '../quiz';
import { SantaControls } from './SantaControls';

type SantaTabProps = {
  santa: SantaViewModel;
  quiz: QuizViewModel;
  stars: readonly Star[];
  canvasDeps?: CanvasDeps;
};

export const SantaTab = ({ santa, quiz, stars, canvasDeps }: SantaTabProps) => (
  <div className="flex w-full max-w-[900px] flex-col items-center">
    <ScreenHeader title="🎅 Santa's Sleigh & the North Star ⭐🦌" caption={santa.caption} />
    <CanvasStage
      label="Animation of Santa's sleigh flying towards the North Star"
      deps={canvasDeps}
      onFrame={(ctx, width, height, time) => {
        santa.tick();
        if (santa.story.current) {
          drawSantaFrame(ctx, width, height, time, santa.story.current, stars);
        }
      }}
    />
    <SantaControls santa={santa} />
    <QuizSection title="🎄 Santa's Star Quiz! 🎄" questions={SANTA_QUESTIONS} quiz={quiz} />
  </div>
);
