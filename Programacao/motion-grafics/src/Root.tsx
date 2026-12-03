import React from 'react';
import {Composition} from 'remotion';
import {Showreel} from './Showreel';
import {DURATION, FPS, H, W} from './timeline';

export const Root: React.FC = () => (
  <Composition id="Showreel" component={Showreel} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
);
