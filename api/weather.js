// GET /api/weather
// 내일 날씨를 조회해서 JSON으로 돌려줍니다. (발송은 하지 않습니다)

import { getConfig, checkConfig } from '../lib/config.js';
import { getWeather } from '../lib/kma.js';
import { buildMessage } from '../lib/message.js';

export default async function handler(req, res) {
  try {
    const config = getConfig();

    // 키를 아직 안 넣은 것은 '고장'이 아니라 '설정 전' 상태입니다.
    // 그래서 500이 아니라 200으로 돌려주고, 화면에서 안내 문구를 보여줍니다.
    const problem = checkConfig(config, ['kmaApiKey']);
    if (problem) {
      return res.status(200).json({ ok: false, needsSetup: true, error: problem });
    }

    const { region, label } = config;
    const weather = await getWeather({
      nx: region.nx,
      ny: region.ny,
      apiKey: config.kmaApiKey,
    });

    const message = buildMessage({
      regionLabel: label,
      today: weather.today,
      tomorrow: weather.tomorrow,
    });

    return res.status(200).json({
      ok: true,
      city: config.city,
      region: { label, nx: region.nx, ny: region.ny },
      base: weather.base,
      today: weather.today,
      tomorrow: weather.tomorrow,
      message: message.text,
      headline: message.headline,
      advice: message.advice,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
