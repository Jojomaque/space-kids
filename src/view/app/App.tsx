import { useState } from 'react';
import { STAR_COUNT, createStars } from '../../model';
import { CHIME, useQuiz, useSantaStory, useSound, useSpaceSimulation } from '../../viewmodel';
import { type CanvasDeps } from '../canvas';
import { TabBar, type TabId } from '../layout';
import { SantaTab } from '../santa';
import { SpaceTab } from '../space';

type AppProps = { canvasDeps?: CanvasDeps };

export const App = ({ canvasDeps }: AppProps) => {
  const [tab, setTab] = useState<TabId>('space');
  const [stars] = useState(() => createStars(STAR_COUNT));
  const sound = useSound();
  const space = useSpaceSimulation(sound);
  const santa = useSantaStory(sound);
  const quiz = useQuiz(sound);

  const selectTab = (next: TabId) => {
    setTab(next);
    sound.play(next === 'santa' ? CHIME.e5 : CHIME.c5, 0.22);
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-[radial-gradient(circle_at_top,#101d42_0%,#070d24_100%)] p-3.5 text-white">
      <TabBar active={tab} onSelect={selectTab} />
      {tab === 'space' ? (
        <SpaceTab space={space} sound={sound} quiz={quiz} stars={stars} canvasDeps={canvasDeps} />
      ) : (
        <SantaTab santa={santa} quiz={quiz} stars={stars} canvasDeps={canvasDeps} />
      )}
    </div>
  );
};
