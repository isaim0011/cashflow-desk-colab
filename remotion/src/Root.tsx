import React from 'react';
import { Composition } from 'remotion';
import { CashflowVideo, TOTAL_FRAMES } from './CashflowVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CashflowEp01"
      component={CashflowVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
