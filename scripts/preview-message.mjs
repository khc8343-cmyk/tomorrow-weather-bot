// API 키 없이도 "메시지 만들기"(3단계)가 잘 되는지 확인하는 연습용 파일입니다.
// 실행:  npm run preview

import { buildMessage } from '../lib/message.js';

const CASES = [
  {
    name: '쌀쌀하고 오늘보다 추운 날',
    today: { tmx: 18 },
    tomorrow: { date: '20260724', tmn: 3, tmx: 11, skyText: '구름많음', ptyText: '', sky: 3, pty: 0, pop: 20 },
  },
  {
    name: '비 오는 날',
    today: { tmx: 24 },
    tomorrow: { date: '20260724', tmn: 19, tmx: 23, skyText: '흐림', ptyText: '비', sky: 4, pty: 1, pop: 80 },
  },
  {
    name: '더운 날',
    today: { tmx: 29 },
    tomorrow: { date: '20260724', tmn: 25, tmx: 34, skyText: '맑음', ptyText: '', sky: 1, pty: 0, pop: 0 },
  },
  {
    name: '평범한 날',
    today: { tmx: 21 },
    tomorrow: { date: '20260724', tmn: 15, tmx: 22, skyText: '맑음', ptyText: '', sky: 1, pty: 0, pop: 10 },
  },
];

for (const c of CASES) {
  const { text } = buildMessage({ regionLabel: '서울', today: c.today, tomorrow: c.tomorrow });
  console.log(`\n─── ${c.name} ───`);
  console.log(text);
}
console.log('');
