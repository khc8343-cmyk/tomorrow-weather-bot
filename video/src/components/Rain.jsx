import React from 'react';
import { AbsoluteFill, useCurrentFrame, random } from 'remotion';
import { C } from '../theme.js';

/**
 * 배경에 흐르는 빗줄기.
 * random(씨앗)은 항상 같은 값을 주기 때문에 프레임마다 흔들리지 않습니다.
 */
export const Rain = ({ count = 70, opacity = 0.5 }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ opacity }}>
      {new Array(count).fill(0).map((_, i) => {
        const x = random(`x-${i}`) * 1920;
        const speed = 9 + random(`s-${i}`) * 12;
        const length = 40 + random(`l-${i}`) * 70;
        const start = random(`o-${i}`) * 1200;
        const y = ((start + frame * speed) % 1400) - 200;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 2,
              height: length,
              borderRadius: 2,
              background: `linear-gradient(to bottom, transparent, ${C.rain})`,
              opacity: 0.15 + random(`a-${i}`) * 0.45,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
