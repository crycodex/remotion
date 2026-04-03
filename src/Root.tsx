import React from "react";
import { Composition } from "remotion";
import { ScopeItVideo } from "./ScopeItVideo";
import { TOTAL_FRAMES } from "./constants";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ScopeItMarketing"
      component={ScopeItVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
