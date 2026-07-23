import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { Scene, useRise } from '../components/Scene.jsx';
import { C } from '../theme.js';

const ITEMS = [
  { icon: '🔓', title: '로그인 없음', body: '회원가입도, 비밀번호도 없습니다' },
  { icon: '🗄️', title: 'DB 없음', body: '설정은 환경변수 하나로 끝' },
  { icon: '💸', title: '무료로 배포', body: 'Vercel 무료 플랜에서 동작' },
  { icon: '⏰', title: '완전 자동', body: '한 번 올려두면 매일 알아서' },
];

const Item = ({ item, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.5 },
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 26,
        width: 620,
        padding: '28px 34px',
        borderRadius: 22,
        background: C.card,
        border: `1px solid ${C.line}`,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 26}px)`,
      }}
    >
      <div style={{ fontSize: 52 }}>{item.icon}</div>
      <div>
        <div style={{ fontSize: 36, fontWeight: 700 }}>{item.title}</div>
        <div style={{ fontSize: 25, color: C.muted, marginTop: 6 }}>{item.body}</div>
      </div>
    </div>
  );
};

export const Features = ({ durationInFrames }) => {
  const heading = useRise(2);

  return (
    <Scene durationInFrames={durationInFrames}>
      <AbsoluteFill
        style={{ justifyContent: 'center', alignItems: 'center', padding: 60 }}
      >
        <div style={{ fontSize: 52, fontWeight: 700, marginBottom: 54, ...heading }}>
          가볍게 만들었습니다
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 26,
            justifyContent: 'center',
            width: 1300,
          }}
        >
          {ITEMS.map((item, i) => (
            <Item key={item.title} item={item} delay={12 + i * 8} />
          ))}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
