import { useRef, useState } from 'react';
import {
  ECLIPSE_CAPTION,
  SEASON_CAPTIONS,
  SPACE_INITIAL_CAPTION,
  SPEED_CAPTIONS,
  VIEW_CAPTIONS,
  createSimulation,
  jumpToSeason,
  lineUpEclipse,
  setSpeedMode,
  setViewMode,
  stepSimulation,
  tickSimulation,
  type Season,
  type Simulation,
  type SpeedMode,
  type ViewMode,
} from '../../model';
import { CHIME, type Sound } from '../sound';
import type { SpaceViewModel } from './types';

export const useSpaceSimulation = (sound: Sound): SpaceViewModel => {
  const simulation = useRef<Simulation | null>(null);
  simulation.current ??= createSimulation();
  const [speedMode, setSpeedState] = useState<SpeedMode>('slow');
  const [viewMode, setViewState] = useState<ViewMode>('orbit');
  const [caption, setCaption] = useState(SPACE_INITIAL_CAPTION);

  const setSpeed = (mode: SpeedMode) => {
    if (simulation.current) setSpeedMode(simulation.current, mode);
    setSpeedState(mode);
    setCaption(SPEED_CAPTIONS[mode]);
    sound.play(mode === 'normal' ? CHIME.c5 : CHIME.g4);
  };

  const setView = (mode: ViewMode) => {
    if (simulation.current) setViewMode(simulation.current, mode);
    setViewState(mode);
    setCaption(VIEW_CAPTIONS[mode]);
    sound.play(CHIME.b4);
  };

  const stepForward = () => {
    if (simulation.current) stepSimulation(simulation.current);
    setSpeedState('pause');
    sound.play(CHIME.d5);
  };

  const triggerEclipse = () => {
    if (simulation.current) lineUpEclipse(simulation.current);
    setViewState('orbit');
    setSpeedState('pause');
    setCaption(ECLIPSE_CAPTION);
    sound.play(CHIME.c4, 0.35);
  };

  const jumpSeason = (season: Season) => {
    if (simulation.current) jumpToSeason(simulation.current, season);
    setViewState('orbit');
    setCaption(SEASON_CAPTIONS[season]);
    sound.play(CHIME.b4);
  };

  const tick = () => {
    if (simulation.current) tickSimulation(simulation.current);
  };

  return {
    simulation,
    speedMode,
    viewMode,
    caption,
    setSpeed,
    setView,
    stepForward,
    triggerEclipse,
    jumpSeason,
    tick,
  };
};
