import { loadFont } from '@remotion/google-fonts/NotoSansKR';

// 한글이 예쁘게 나오도록 Noto Sans KR을 불러옵니다.
// (한글 폰트는 subset이 숫자로 잘려 있어서 subsets를 지정하지 않습니다.
//  브라우저가 실제로 쓰인 글자에 해당하는 조각만 내려받습니다.)
const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '700', '900'],
});

export const FONT = `${fontFamily}, "Malgun Gothic", system-ui, sans-serif`;

// 웹페이지(public/index.html)의 다크 테마와 같은 색을 씁니다.
export const C = {
  bg: '#0e1017',
  bgSoft: '#151824',
  card: '#1c1f2b',
  cardSoft: '#232736',
  line: '#2f3446',
  text: '#f2f4fa',
  muted: '#8b93a7',
  accent: '#60a5fa',
  accentDeep: '#2563eb',
  ok: '#34d399',
  warn: '#fbbf24',
  rain: '#7aa7d9',
};

export const FPS = 30;

// 장면 순서와 길이 (프레임 단위, 30fps 기준)
export const SCENES = {
  problem: { from: 0, duration: 150 },   // 0.0s ~  5.0s
  title: { from: 150, duration: 120 },   // 5.0s ~  9.0s
  flow: { from: 270, duration: 180 },    // 9.0s ~ 15.0s
  message: { from: 450, duration: 150 }, // 15.0s ~ 20.0s
  features: { from: 600, duration: 90 }, // 20.0s ~ 23.0s
  outro: { from: 690, duration: 60 },    // 23.0s ~ 25.0s
};

export const TOTAL_FRAMES = 750; // 25초
