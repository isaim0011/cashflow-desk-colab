import React from 'react';
import { Composition } from 'remotion';
import { SavageRoastShort, SapphicListShort, WeeklyShoppingShort } from './WLWShorts';
import { WaitIHaveATheoryShort } from './WaitIHaveATheory';

export const WLWRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WaitIHaveATheory"
        component={WaitIHaveATheoryShort}
        durationInFrames={360}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SavageRoast"
        component={SavageRoastShort}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SapphicList"
        component={SapphicListShort}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WeeklyShopping"
        component={WeeklyShoppingShort}
        durationInFrames={360}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
