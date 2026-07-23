// GET/POST /api/send
// 내일 날씨를 조회 -> 메시지 생성 -> 텔레그램 발송.
// Vercel Cron이 매일 이 주소를 호출하고, 웹페이지의 "지금 바로 보내기" 버튼도 여기를 부릅니다.

import { getConfig, checkConfig } from '../lib/config.js';
import { getWeather } from '../lib/kma.js';
import { buildMessage } from '../lib/message.js';
import { sendTelegram } from '../lib/telegram.js';

export default async function handler(req, res) {
  try {
    const config = getConfig();

    const problem = checkConfig(config, [
      'kmaApiKey',
      'telegramToken',
      'telegramChatId',
    ]);
    if (problem) {
      // '고장'이 아니라 '설정 전' 상태 → 200으로 돌려주고 화면에서 안내합니다.
      return res.status(200).json({ ok: false, needsSetup: true, error: problem });
    }

    // 1) 날씨 가져오기
    const { region, label } = config;
    const weather = await getWeather({
      nx: region.nx,
      ny: region.ny,
      apiKey: config.kmaApiKey,
    });

    // 2) 메시지 만들기
    const message = buildMessage({
      regionLabel: label,
      today: weather.today,
      tomorrow: weather.tomorrow,
    });

    // 3) 텔레그램으로 보내기
    const sent = await sendTelegram({
      token: config.telegramToken,
      chatId: config.telegramChatId,
      text: message.text,
    });

    return res.status(200).json({
      ok: true,
      sent: true,
      messageId: sent.messageId,
      message: message.text,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, sent: false, error: err.message });
  }
}
