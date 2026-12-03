import './fonts';
import React from 'react';
import {AbsoluteFill, Html5Audio, staticFile, useCurrentFrame} from 'remotion';
import {Grain, Vignette} from './components/fx';
import {HUD} from './components/HUD';
import {hit} from './lib/math';
import {Finale} from './scenes/Finale';
import {Fluid} from './scenes/Fluid';
import {Intro} from './scenes/Intro';
import {Kinetic} from './scenes/Kinetic';
import {Montage} from './scenes/Montage';
import {Particles} from './scenes/Particles';
import {Shapes} from './scenes/Shapes';
import {ThreeD} from './scenes/ThreeD';
import {Title} from './scenes/Title';
import {C} from './theme';
import {KICKS, SCENES} from './timeline';

type Slot = {Comp: React.FC<{t: number}>; start: number; from: number; to: number};

// `start` is the scene's beat-zero; `from`/`to` include pre-roll and overlap for transitions.
const SLOTS: Slot[] = [
  {Comp: Intro, start: SCENES.intro, from: 0, to: 61},
  {Comp: Title, start: SCENES.title, from: 60, to: 184},
  {Comp: Kinetic, start: SCENES.kinetic, from: 170, to: 300},
  {Comp: Shapes, start: SCENES.shapes, from: 294, to: 420},
  {Comp: ThreeD, start: SCENES.threeD, from: 420, to: 540},
  {Comp: Particles, start: SCENES.particles, from: 540, to: 660},
  {Comp: Fluid, start: SCENES.fluid, from: 660, to: 720},
  {Comp: Montage, start: SCENES.montage, from: 720, to: 780},
  {Comp: Finale, start: SCENES.finale, from: 780, to: 900},
];

export const Showreel: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = KICKS.reduce((acc, k) => acc + hit(f, k, 6), 0);
  return (
    <AbsoluteFill style={{background: C.ink, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${1 + 0.014 * pulse})`}}>
        {SLOTS.filter((s) => f >= s.from && f < s.to).map(({Comp, start}) => (
          <Comp key={start} t={f - start} />
        ))}
      </AbsoluteFill>
      <Vignette />
      <Grain />
      <HUD />
      <Html5Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
