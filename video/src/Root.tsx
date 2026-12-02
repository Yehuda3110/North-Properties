import React from 'react';
import {Composition} from 'remotion';
import {KesherReel} from './Main';
import {DURATION, FPS, H, W} from './theme';

export const Root: React.FC = () => (
  <Composition id="KesherReel" component={KesherReel} durationInFrames={DURATION} fps={FPS} width={W} height={H} defaultProps={{bgm: true}} />
);
