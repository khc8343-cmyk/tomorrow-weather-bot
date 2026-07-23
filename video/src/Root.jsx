import React from 'react';
import { Composition } from 'remotion';
import { ProductIntro } from './ProductIntro.jsx';
import { TOTAL_FRAMES, FPS } from './theme.js';

export const RemotionRoot = () => (
  <>
    <Composition
      id="ProductIntro"
      component={ProductIntro}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
