// 숫자로 된 날씨를 '읽기 좋은 문장 + 한 줄 조언'으로 바꿉니다.

const SKY_EMOJI = { 1: '☀️', 3: '⛅', 4: '☁️' };
const PTY_EMOJI = { 1: '🌧️', 2: '🌧️', 3: '❄️', 4: '🌦️' };

/** "20260724" -> "7월 24일 (금)" */
export function formatDate(ymd) {
  const y = Number(ymd.slice(0, 4));
  const m = Number(ymd.slice(4, 6));
  const d = Number(ymd.slice(6, 8));
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][
    new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  ];
  return `${m}월 ${d}일 (${weekday})`;
}

/**
 * 한 줄 조언을 만듭니다. 위에 있는 규칙일수록 우선입니다.
 * @param {object} tomorrow  내일 요약
 * @param {object|null} today  오늘 요약 (없으면 기온 비교는 건너뜁니다)
 */
export function buildAdvice(tomorrow, today) {
  const advice = [];
  const { tmn, tmx, pty, pop } = tomorrow;

  // 1) 비 · 눈
  if (pty === 3) advice.push('눈이 와요. 미끄러우니 조심하세요 ❄️');
  else if (pty === 1 || pty === 2 || pty === 4) advice.push('비 소식이 있어요. 우산 챙기세요 ☂️');
  else if (pop !== null && pop >= 60) advice.push(`비 올 확률이 ${pop}%예요. 우산 챙기세요 ☂️`);

  // 2) 추위 · 더위
  if (tmn !== null && tmn <= 0) advice.push('영하로 떨어져요. 두껍게 입으세요 🧣');
  else if (tmn !== null && tmn <= 5) advice.push('아침에 많이 쌀쌀해요. 두껍게 입으세요 🧥');
  if (tmx !== null && tmx >= 33) advice.push('폭염 수준이에요. 물 자주 드세요 🥵');
  else if (tmx !== null && tmx >= 30) advice.push('더워요. 시원하게 입으세요 💧');

  // 3) 오늘과 비교 (기온 차이가 5도 이상일 때만)
  if (today?.tmx !== null && today?.tmx !== undefined && tmx !== null) {
    const diff = Math.round(tmx - today.tmx);
    if (diff <= -5) advice.push(`오늘보다 ${Math.abs(diff)}도 낮아요. 겉옷 챙기세요 🧥`);
    else if (diff >= 5) advice.push(`오늘보다 ${diff}도 높아요. 가볍게 입으세요 👕`);
  }

  if (advice.length === 0) advice.push('무난한 날씨예요. 편하게 다녀오세요 🙂');

  // 너무 길어지지 않게 최대 2줄만 씁니다.
  return advice.slice(0, 2);
}

/**
 * 텔레그램으로 보낼 최종 메시지를 만듭니다.
 * @returns {{ text: string, headline: string, advice: string[] }}
 */
export function buildMessage({ regionLabel, today, tomorrow }) {
  const emoji = PTY_EMOJI[tomorrow.pty] ?? SKY_EMOJI[tomorrow.sky] ?? '🌤️';
  const weather = tomorrow.ptyText
    ? `${tomorrow.skyText}, ${tomorrow.ptyText}`
    : tomorrow.skyText;

  const temp =
    tomorrow.tmn !== null && tomorrow.tmx !== null
      ? `최저 ${tomorrow.tmn}도 / 최고 ${tomorrow.tmx}도`
      : '기온 정보 없음';

  const headline = `${temp}, ${weather}`;
  const advice = buildAdvice(tomorrow, today);

  const lines = [
    `${emoji} 내일 ${regionLabel} 날씨`,
    `${formatDate(tomorrow.date)}`,
    '',
    headline,
  ];
  if (tomorrow.pop !== null) lines.push(`강수확률 ${tomorrow.pop}%`);
  lines.push('', ...advice);

  return { text: lines.join('\n'), headline, advice };
}
