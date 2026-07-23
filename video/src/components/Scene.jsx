import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { C, FONT } from '../theme.js';

/**
 * 모든 장면을 감싸는 껍데기.
 * 장면이 시작할 때 부드럽게 나타나고, 끝날 때 사라집니다.
 */
export const Scene = ({ children, durationInFrames, background }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        background: background ?? C.bg,
        fontFamily: FONT,
        color: C.text,
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * 아래에서 살짝 올라오며 나타나는 효과.
 * delay 만큼 늦게 시작합니다.
 */
export const useRise = (delay = 0, distance = 28) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - delay, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // 부드럽게 감속 (ease-out cubic)
  const eased = 1 - Math.pow(1 - t, 3);
  return {
    opacity: eased,
    transform: `translateY(${(1 - eased) * distance}px)`,
  };
};
