import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { Scene, useRise } from '../components/Scene.jsx';
import { Rain } from '../components/Rain.jsx';
import { C } from '../theme.js';

export const Problem = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const line1 = useRise(8);
  const line2 = useRise(52);
  const line3 = useRise(92);

  // 배경이 서서히 밝아지며 답답한 느낌 → 전환 준비
  const glow = interpolate(frame, [0, durationInFrames], [0.15, 0.4], {
    extrapolateRight: 'clamp',
  });

  return (
    <Scene
      durationInFrames={durationInFrames}
      background={`radial-gradient(ellipse at 50% 120%, rgba(37,99,235,${glow}) 0%, ${C.bg} 60%)`}
    >
      <Rain count={80} opacity={0.55} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: 80,
        }}
      >
        <div style={{ fontSize: 96, ...line1 }}>☔️</div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            marginTop: 28,
            ...line2,
          }}
        >
          오늘도 우산을 안 챙겼다.
        </div>

        <div
          style={{
            fontSize: 38,
            fontWeight: 400,
            color: C.muted,
            marginTop: 30,
            lineHeight: 1.5,
            ...line3,
          }}
        >
          매일 날씨를 찾아보는 건 귀찮고,
          <br />
          그러다 보면 자꾸 잊어버리니까.
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
