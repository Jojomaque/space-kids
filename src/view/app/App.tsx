import { useState } from 'react';
import { STAR_COUNT, createStars } from '../../model';
import { useQuiz, useSound, useSpaceSimulation } from '../../viewmodel';
import type { CanvasDeps } from '../canvas';
import { SpaceTab } from '../space';

type AppProps = { canvasDeps?: CanvasDeps };

export const App = ({ canvasDeps }: AppProps) => {
  const [stars] = useState(() => createStars(STAR_COUNT));
  const sound = useSound();
  const space = useSpaceSimulation(sound);
  const quiz = useQuiz(sound);

  return (
    <div className="flex min-h-screen flex-col items-center bg-[radial-gradient(circle_at_top,#101d42_0%,#070d24_100%)] p-3.5 text-white">
      <SpaceTab space={space} sound={sound} quiz={quiz} stars={stars} canvasDeps={canvasDeps} />
    </div>
  );
};
