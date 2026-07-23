import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Scene, useRise } from '../components/Scene.jsx';
import { C } from '../theme.js';

const STEPS = [
  {
    icon: '🛰️',
    tag: '1. 가져오기',
    title: '기상청 API',
    body: '내일의 기온과\n하늘 상태를 조회합니다',
    color: C.accent,
  },
  {
    icon: '✍️',
    tag: '2. 바꾸기',
    title: '한 줄 조언으로',
    body: '“오늘보다 5도 낮아요,\n겉옷 챙기세요”',
    color: C.warn,
  },
  {
    icon: '📮',
    tag: '3. 보내기',
    title: '텔레그램 발송',
    body: '매일 아침 7시,\n알아서 도착합니다',
    color: C.ok,
  },
];

const Card = ({ step, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.6 },
  });

  return (
    <div
      style={{
        width: 420,
        padding: '38px 34px',
        borderRadius: 26,
        background: C.card,
        border: `1px solid ${C.line}`,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px) scale(${0.94 + enter * 0.06})`,
      }}
    >
      <div style={{ fontSize: 60, lineHeight: 1 }}>{step.icon}</div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: step.color,
          marginTop: 22,
          letterSpacing: '0.02em',
        }}
      >
        {step.tag}
      </div>
      <div style={{ fontSize: 40, fontWeight: 700, marginTop: 8 }}>{step.title}</div>
      <div
        style={{
          fontSize: 27,
          color: C.muted,
          marginTop: 16,
          lineHeight: 1.55,
          whiteSpace: 'pre-line',
        }}
      >
        {step.body}
      </div>
    </div>
  );
};

const Arrow = ({ delay }) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame - delay, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 74,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 42,
        color: C.line,
        opacity: grow,
        transform: `translateX(${(1 - grow) * -14}px)`,
      }}
    >
      ▸
    </div>
  );
};

export const Flow = ({ durationInFrames }) => {
  const heading = useRise(4);
  const caption = useRise(120);

  return (
    <Scene durationInFrames={durationInFrames}>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            marginBottom: 60,
            ...heading,
          }}
        >
          이렇게 동작합니다
        </div>

        <div style={{ display: 'flex', alignItems: 'stretch' }}>
          <Card step={STEPS[0]} delay={14} />
          <Arrow delay={44} />
          <Card step={STEPS[1]} delay={54} />
          <Arrow delay={84} />
          <Card step={STEPS[2]} delay={94} />
        </div>

        <div
          style={{
            fontSize: 30,
            color: C.muted,
            marginTop: 62,
            ...caption,
          }}
        >
          Vercel Cron이 하루 한 번, 알아서 실행합니다
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
