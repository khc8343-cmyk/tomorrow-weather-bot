// 텔레그램 봇으로 메시지를 보냅니다.
// 봇 만들기: 텔레그램에서 @BotFather 검색 -> /newbot -> 토큰 받기

/**
 * @param {{ token: string, chatId: string, text: string }} params
 */
export async function sendTelegram({ token, chatId, text }) {
  if (!token) throw new Error('텔레그램 봇 토큰(TELEGRAM_BOT_TOKEN)이 없습니다.');
  if (!chatId) throw new Error('텔레그램 채팅 ID(TELEGRAM_CHAT_ID)가 없습니다.');

  let res;
  try {
    res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  } catch (err) {
    // 인터넷은 되는데 텔레그램 서버에만 못 닿는 경우가 있습니다.
    // (일부 국내 통신망/보안프로그램이 api.telegram.org 를 막습니다)
    throw new Error(
      'api.telegram.org 에 접속할 수 없습니다. ' +
        '지금 쓰는 네트워크가 텔레그램을 막고 있을 수 있어요. ' +
        '휴대폰 핫스팟으로 바꾸거나, Vercel에 배포해서 테스트해 보세요. ' +
        `(원인: ${err.cause?.code || err.name})`
    );
  }

  const json = await res.json().catch(() => null);

  if (!json?.ok) {
    throw new Error(
      `텔레그램 발송 실패: ${json?.description ?? `HTTP ${res.status}`}`
    );
  }

  return { messageId: json.result?.message_id ?? null };
}
