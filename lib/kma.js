// 기상청 단기예보 API 호출 + 필요한 값만 뽑아내기
//
// 엔드포인트: https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst
// (기상청41_단기예보 조회서비스 오픈API 활용가이드 기준)

const BASE_URL =
  'https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst';

// 단기예보는 하루 8번 발표됩니다. (최신 발표부터 나열)
const BASE_TIMES = ['2300', '2000', '1700', '1400', '1100', '0800', '0500', '0200'];

// 발표 직후에는 아직 자료가 없어서, 10분 정도 지난 뒤에 조회합니다.
const READY_DELAY_MIN = 10;

const SKY_TEXT = { 1: '맑음', 3: '구름많음', 4: '흐림' };
const PTY_TEXT = { 0: '', 1: '비', 2: '비/눈', 3: '눈', 4: '소나기' };

function pad2(n) {
  return String(n).padStart(2, '0');
}

/**
 * 지금 시각을 '한국 시간'으로 바꿉니다.
 * Vercel 서버는 UTC로 돌아가므로 9시간을 더해줍니다.
 * (더한 뒤에는 getUTCHours() 같은 UTC 함수로 읽어야 한국 시간이 나옵니다)
 */
export function kstNow(now = new Date()) {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000);
}

/** Date -> "20260723" 형태 문자열 */
export function toYmd(kst) {
  return `${kst.getUTCFullYear()}${pad2(kst.getUTCMonth() + 1)}${pad2(kst.getUTCDate())}`;
}

/** 하루를 더하거나 뺍니다. */
export function addDays(kst, days) {
  return new Date(kst.getTime() + days * 24 * 60 * 60 * 1000);
}

/**
 * 지금 조회할 수 있는 가장 최신 발표시각을 고릅니다.
 * 예) 한국시간 09:30 -> 0800 발표본
 */
export function pickBase(kst) {
  const nowMin = kst.getUTCHours() * 60 + kst.getUTCMinutes();

  for (const t of BASE_TIMES) {
    const readyMin = Number(t.slice(0, 2)) * 60 + Number(t.slice(2)) + READY_DELAY_MIN;
    if (nowMin >= readyMin) {
      return { base_date: toYmd(kst), base_time: t };
    }
  }
  // 새벽 02:10 이전이면 아직 오늘 발표본이 없으므로 '어제 23시' 발표본을 씁니다.
  return { base_date: toYmd(addDays(kst, -1)), base_time: '2300' };
}

/**
 * 공공데이터포털 인증키 처리.
 * 포털은 'Encoding 키'와 'Decoding 키' 두 가지를 줍니다.
 * - Encoding 키(%2B 같은 게 섞여 있음)  -> 그대로 사용
 * - Decoding 키(+, = 등이 그대로 보임) -> 우리가 인코딩해서 사용
 */
function encodeServiceKey(key) {
  return /%[0-9A-Fa-f]{2}/.test(key) ? key : encodeURIComponent(key);
}

/**
 * 기상청 API를 호출해서 예보 항목(items) 배열을 그대로 받아옵니다.
 */
export async function fetchForecast({ nx, ny, apiKey, now = new Date() }) {
  if (!apiKey) throw new Error('기상청 API 키(KMA_API_KEY)가 없습니다.');

  const kst = kstNow(now);
  const base = pickBase(kst);

  const url =
    `${BASE_URL}?serviceKey=${encodeServiceKey(apiKey)}` +
    `&pageNo=1&numOfRows=1000&dataType=JSON` +
    `&base_date=${base.base_date}&base_time=${base.base_time}&nx=${nx}&ny=${ny}`;

  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  const raw = await res.text();

  // 키가 잘못되면 JSON이 아니라 "Unauthorized" 또는 XML 에러가 돌아옵니다.
  // returnAuthMsg 안에 진짜 이유가 들어있는 경우가 많아 먼저 꺼내봅니다.
  const authMsg = raw.match(/<returnAuthMsg>(.*?)<\/returnAuthMsg>/)?.[1];

  if (res.status === 401 || res.status === 403 || authMsg) {
    throw new Error(
      `기상청 API 키 오류 (${authMsg || `HTTP ${res.status}`}). ` +
        `KMA_API_KEY 값을 확인하세요. 포털에서 키를 발급받은 직후에는 적용까지 1시간 정도 걸릴 수 있습니다.`
    );
  }
  if (!res.ok) {
    throw new Error(`기상청 서버 응답 오류 (HTTP ${res.status}) ${raw.slice(0, 80)}`);
  }

  let json;
  try {
    json = JSON.parse(raw);
  } catch {
    throw new Error(`기상청 응답을 읽을 수 없습니다: ${raw.slice(0, 120)}`);
  }

  const header = json?.response?.header;
  if (header?.resultCode !== '00') {
    throw new Error(
      `기상청 API 오류 [${header?.resultCode}] ${header?.resultMsg ?? '알 수 없음'}`
    );
  }

  const items = json?.response?.body?.items?.item ?? [];
  return { items, base };
}

/**
 * 예보 항목 중 특정 날짜(예: 내일)만 골라 요약합니다.
 * @param {Array} items  fetchForecast 가 준 배열
 * @param {string} ymd   "20260724" 형태
 */
export function summarizeDay(items, ymd) {
  const day = items.filter((it) => it.fcstDate === ymd);
  if (day.length === 0) return null;

  const pick = (cat) => day.filter((it) => it.category === cat);
  const nums = (cat) =>
    pick(cat)
      .map((it) => Number(it.fcstValue))
      .filter((n) => Number.isFinite(n));

  const temps = nums('TMP');

  // TMN(일 최저) / TMX(일 최고)가 있으면 그 값을, 없으면 시간별 기온에서 계산합니다.
  const tmnRaw = nums('TMN');
  const tmxRaw = nums('TMX');
  const tmn = tmnRaw.length ? tmnRaw[0] : temps.length ? Math.min(...temps) : null;
  const tmx = tmxRaw.length ? tmxRaw[0] : temps.length ? Math.max(...temps) : null;

  // 하늘상태: 낮(15시) 기준, 없으면 그날 첫 값
  const skyItems = pick('SKY');
  const skyAt15 = skyItems.find((it) => it.fcstTime === '1500');
  const sky = Number((skyAt15 ?? skyItems[0])?.fcstValue ?? 0) || null;

  // 강수형태: 하루 중 비/눈이 한 번이라도 예보되면 그 값을 씁니다.
  const ptyHit = pick('PTY').find((it) => it.fcstValue !== '0');
  const pty = ptyHit ? Number(ptyHit.fcstValue) : 0;

  const pops = nums('POP');
  const pop = pops.length ? Math.max(...pops) : null;

  return {
    date: ymd,
    tmn,
    tmx,
    sky,
    skyText: SKY_TEXT[sky] ?? '정보없음',
    pty,
    ptyText: PTY_TEXT[pty] ?? '',
    pop,
  };
}

/**
 * 한 번의 호출로 '오늘'과 '내일' 요약을 모두 만듭니다.
 * (오늘 기온은 "오늘보다 몇 도 낮아요" 비교에 씁니다)
 */
export async function getWeather({ nx, ny, apiKey, now = new Date() }) {
  const { items, base } = await fetchForecast({ nx, ny, apiKey, now });

  const kst = kstNow(now);
  const todayYmd = toYmd(kst);
  const tomorrowYmd = toYmd(addDays(kst, 1));

  const tomorrow = summarizeDay(items, tomorrowYmd);
  if (!tomorrow) {
    throw new Error('내일 예보 데이터를 찾지 못했습니다. 잠시 후 다시 시도해 주세요.');
  }

  return {
    base,
    today: summarizeDay(items, todayYmd),
    tomorrow,
  };
}
