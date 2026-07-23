import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Scene, useRise } from '../components/Scene.jsx';
import { C } from '../theme.js';

export const Outro = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame: frame - 2, fps, config: { damping: 13, mass: 0.6 } });
  const line = useRise(18);
  const halo = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <Scene durationInFrames={durationInFrames}>
      <AbsoluteFill
        style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
      >
        <div
          style={{
            position: 'absolute',
            width: 1000,
            height: 1000,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(96,165,250,0.18) 0%, transparent 65%)',
            opacity: halo,
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            transform: `scale(${0.85 + pop * 0.15})`,
            opacity: pop,
          }}
        >
          <div style={{ fontSize: 92 }}>🌤️</div>
          <div style={{ fontSize: 82, fontWeight: 900, letterSpacing: '-0.04em' }}>
            내일 날씨 알림 봇
          </div>
        </div>

        <div
          style={{
            fontSize: 40,
            color: C.accent,
            fontWeight: 500,
            marginTop: 34,
            ...line,
          }}
        >
          오늘 만들고, 내일 아침부터 받아보세요.
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
