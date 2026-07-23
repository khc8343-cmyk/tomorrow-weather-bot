import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Scene, useRise } from '../components/Scene.jsx';
import { C } from '../theme.js';

export const Title = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 로고가 통통 튀며 등장
  const pop = spring({ frame: frame - 4, fps, config: { damping: 12, mass: 0.7 } });
  const name = useRise(26);
  const sub = useRise(48);

  // 뒤에서 은은하게 퍼지는 빛
  const halo = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <Scene durationInFrames={durationInFrames}>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 900,
            height: 900,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(96,165,250,0.20) 0%, transparent 65%)`,
            transform: `scale(${0.6 + halo * 0.5})`,
            opacity: halo,
          }}
        />

        <div
          style={{
            fontSize: 150,
            transform: `scale(${pop}) rotate(${(1 - pop) * -18}deg)`,
          }}
        >
          🌤️
        </div>

        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: '-0.04em',
            marginTop: 20,
            ...name,
          }}
        >
          내일 날씨 알림 봇
        </div>

        <div
          style={{
            fontSize: 40,
            color: C.accent,
            fontWeight: 500,
            marginTop: 26,
            ...sub,
          }}
        >
          찾아보지 않아도, 먼저 알려드립니다.
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
