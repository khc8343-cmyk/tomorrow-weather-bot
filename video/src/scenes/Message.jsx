import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Scene, useRise } from '../components/Scene.jsx';
import { C } from '../theme.js';

// 실제로 발송된 메시지입니다.
const LINES = [
  { text: '🌧️ 내일 서울 날씨', weight: 700, size: 30 },
  { text: '7월 24일 (금)', size: 25, color: C.muted },
  { gap: 16 },
  { text: '최저 24도 / 최고 29도, 흐림, 비', size: 26, nowrap: true },
  { text: '강수확률 60%', size: 25, color: C.muted },
  { gap: 16 },
  { text: '비 소식이 있어요. 우산 챙기세요 ☂️', size: 27, color: C.accent, weight: 500 },
];

const Line = ({ item, delay }) => {
  const frame = useCurrentFrame();

  if (item.gap) return <div style={{ height: item.gap }} />;

  const show = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        fontSize: item.size,
        fontWeight: item.weight ?? 400,
        color: item.color ?? C.text,
        lineHeight: 1.5,
        whiteSpace: item.nowrap ? 'nowrap' : 'normal',
        opacity: show,
        transform: `translateY(${(1 - show) * 8}px)`,
      }}
    >
      {item.text}
    </div>
  );
};

const Phone = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 10, fps, config: { damping: 15, mass: 0.8 } });
  const bubble = spring({ frame: frame - 34, fps, config: { damping: 16, mass: 0.6 } });

  return (
    <div
      style={{
        width: 530,
        height: 790,
        borderRadius: 54,
        background: '#0b0d14',
        border: `10px solid #2a2f40`,
        boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
        padding: 22,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 60}px) scale(${0.93 + enter * 0.07})`,
      }}
    >
      {/* 텔레그램 헤더 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          paddingBottom: 20,
          borderBottom: `1px solid ${C.line}`,
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: C.accentDeep,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
          }}
        >
          🌤️
        </div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>날씨 알림 봇</div>
          <div style={{ fontSize: 18, color: C.ok }}>bot</div>
        </div>
      </div>

      {/* 말풍선 */}
      <div
        style={{
          marginTop: 28,
          background: C.card,
          borderRadius: '22px 22px 22px 6px',
          padding: '24px 26px',
          opacity: bubble,
          transform: `scale(${0.9 + bubble * 0.1})`,
          transformOrigin: 'left top',
        }}
      >
        {LINES.map((item, i) => (
          <Line key={i} item={item} delay={46 + i * 9} />
        ))}
        <div
          style={{
            fontSize: 17,
            color: C.muted,
            textAlign: 'right',
            marginTop: 14,
          }}
        >
          오전 7:02
        </div>
      </div>
    </div>
  );
};

export const Message = ({ durationInFrames }) => {
  const heading = useRise(6);
  const sub = useRise(28);
  const note = useRise(96);

  return (
    <Scene durationInFrames={durationInFrames}>
      <AbsoluteFill
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 140,
          padding: 80,
        }}
      >
        <div style={{ width: 640 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.25,
              ...heading,
            }}
          >
            아침에 눈 뜨면
            <br />
            이미 도착해 있습니다
          </div>

          <div
            style={{
              fontSize: 32,
              color: C.muted,
              marginTop: 30,
              lineHeight: 1.6,
              ...sub,
            }}
          >
            숫자만 던져주지 않습니다.
            <br />
            오늘과 비교해서 <span style={{ color: C.text }}>무엇을 챙길지</span>까지
            <br />
            한 줄로 알려줍니다.
          </div>

          <div
            style={{
              display: 'inline-block',
              marginTop: 40,
              padding: '14px 24px',
              borderRadius: 999,
              border: `1px solid ${C.line}`,
              background: C.bgSoft,
              fontSize: 25,
              color: C.muted,
              ...note,
            }}
          >
            📍 전국 273개 지역 지원
          </div>
        </div>

        <Phone />
      </AbsoluteFill>
    </Scene>
  );
};
