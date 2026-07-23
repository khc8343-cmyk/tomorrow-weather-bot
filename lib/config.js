// 환경변수에서 설정을 읽어옵니다.
// ⚠️ API 키와 토큰은 절대 코드에 직접 쓰지 마세요. 항상 환경변수로!

import { findRegion, regionLabel } from './regions.js';

export function getConfig() {
  const city = (process.env.DEFAULT_CITY || '서울').trim();
  const region = findRegion(city);

  return {
    city,
    region,
    label: regionLabel(region),
    kmaApiKey: process.env.KMA_API_KEY || '',
    telegramToken: process.env.TELEGRAM_BOT_TOKEN || '',
    telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
  };
}

/**
 * 꼭 필요한 환경변수가 빠졌는지 확인합니다.
 * @param {string[]} required 확인할 항목 이름들
 * @returns {string|null} 문제가 있으면 안내 문구, 없으면 null
 */
export function checkConfig(config, required) {
  const NAMES = {
    kmaApiKey: 'KMA_API_KEY',
    telegramToken: 'TELEGRAM_BOT_TOKEN',
    telegramChatId: 'TELEGRAM_CHAT_ID',
  };

  const missing = required.filter((k) => !config[k]).map((k) => NAMES[k]);
  if (missing.length) {
    return `환경변수가 설정되지 않았습니다: ${missing.join(', ')} (.env.local 또는 Vercel 환경변수를 확인하세요)`;
  }
  if (!config.region) {
    return `'${config.city}' 지역을 찾을 수 없습니다. DEFAULT_CITY를 '서울' 또는 '부산 해운대구'처럼 적어주세요.`;
  }
  return null;
}
