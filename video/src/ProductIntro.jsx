import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SCENES, C } from './theme.js';
import { Problem } from './scenes/Problem.jsx';
import { Title } from './scenes/Title.jsx';
import { Flow } from './scenes/Flow.jsx';
import { Message } from './scenes/Message.jsx';
import { Features } from './scenes/Features.jsx';
import { Outro } from './scenes/Outro.jsx';

// 장면을 순서대로 이어 붙입니다. 길이는 theme.js 의 SCENES 에서 관리합니다.
const ORDER = [
  [SCENES.problem, Problem],
  [SCENES.title, Title],
  [SCENES.flow, Flow],
  [SCENES.message, Message],
  [SCENES.features, Features],
  [SCENES.outro, Outro],
];

export const ProductIntro = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    {ORDER.map(([scene, Component], i) => (
      <Sequence
        key={i}
        from={scene.from}
        durationInFrames={scene.duration}
      >
        <Component durationInFrames={scene.duration} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
