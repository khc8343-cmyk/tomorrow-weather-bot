# 🌤 내일 날씨 알림 봇

매일 아침, **"내일 날씨와 챙길 것"** 을 텔레그램으로 보내주는 서비스입니다.
웹페이지에서 날씨를 확인하고, 버튼으로 즉시 테스트 발송도 할 수 있어요.

- **날씨 출처** — 기상청 단기예보 조회서비스 (공공데이터포털)
- **발송** — 텔레그램 봇
- **실행** — Vercel Cron으로 매일 1회 자동 발송
- **필요한 것** — Node.js 20 이상

---

## 📁 폴더 구조

```
147/
├── public/
│   └── index.html          웹페이지 (날씨 표시 + 발송 버튼)
├── api/
│   ├── weather.js          GET  /api/weather → 내일 날씨를 JSON으로
│   └── send.js             POST /api/send    → 날씨를 텔레그램으로 발송
├── lib/
│   ├── kma.js              기상청 API 호출 + 값 뽑아내기
│   ├── message.js          숫자 → 읽기 좋은 문장 + 한 줄 조언
│   ├── telegram.js         텔레그램 발송
│   ├── regions.js          지역 이름 → 격자 좌표(273개)
│   └── config.js           환경변수 읽기 + 빠진 값 확인
├── scripts/
│   └── preview-message.mjs 키 없이 메시지 문장만 미리보기
├── video/                  소개 영상 제작용 (배포에는 포함되지 않음)
├── dev-server.mjs          내 컴퓨터에서 테스트용 서버 (Vercel에선 안 씀)
├── vercel.json             매일 자동 실행(Cron) 시간 설정
├── .vercelignore           배포에서 뺄 폴더
├── .env.example            환경변수 양식  ← GitHub에 올라감 (값은 비어 있음)
├── .env.local              내 실제 키     ← 절대 안 올라감 (.gitignore)
└── api.md                  발급받은 키를 적어둔 개인 메모 ← 절대 안 올라감 (.gitignore)
```

---

## ⬇️ 처음 받아서 실행하기

```bash
git clone <이 저장소 주소>
cd 147
cp .env.example .env.local   # Windows PowerShell: Copy-Item .env.example .env.local
```

그 다음 `.env.local` 에 아래 표의 키 4개를 채우고 `npm run dev` 를 실행하세요.
설치할 의존성은 없습니다. (외부 패키지를 쓰지 않습니다)

---

## 🔑 API 키 관리 (중요)

키는 **코드에 절대 쓰지 않고** 환경변수로만 다룹니다.
`lib/config.js` 가 `process.env` 에서만 값을 읽고, 다른 파일에는 키가 등장하지 않습니다.

| 어디서 쓰나 | 어디에 넣나 |
|---|---|
| 내 컴퓨터 | `.env.local` 파일 (`.gitignore`에 등록되어 커밋되지 않음) |
| 실제 서비스 | Vercel 대시보드 → Settings → **Environment Variables** |

### GitHub에 올라가지 않는 파일

아래 두 파일에는 실제 키가 들어있어 `.gitignore` 로 막아두었습니다. **이 목록을 지우지 마세요.**

| 파일 | 내용 |
|---|---|
| `.env.local` | 실제로 동작에 쓰이는 키 4개 |
| `api.md` | 공공데이터포털·BotFather에서 받은 키를 붙여넣어 둔 개인 메모 |

> ⚠️ 새 파일에 키를 적어둘 일이 생기면 **먼저 `.gitignore` 에 추가**하고 적으세요.
> 커밋 전에 `git status` 로 올라갈 파일 목록을 눈으로 확인하는 습관을 들이면 안전합니다.

### 키가 실수로 공개되었다면

지우고 다시 커밋해도 기록에는 남습니다. **반드시 키를 새로 발급받으세요.**

- 기상청 키 — 공공데이터포털 → 마이페이지 → 개발계정 → 인증키 재발급
- 텔레그램 토큰 — `@BotFather` → `/revoke` 후 새 토큰 발급

`.env.local`은 이미 만들어져 있습니다. 값만 채우면 됩니다.

| 이름 | 값 얻는 곳 |
|---|---|
| `KMA_API_KEY` | [공공데이터포털](https://www.data.go.kr) → "단기예보 조회서비스" 활용신청 → 마이페이지의 일반 인증키 |
| `TELEGRAM_BOT_TOKEN` | 텔레그램에서 `@BotFather` → `/newbot` |
| `TELEGRAM_CHAT_ID` | 봇에게 아무 말이나 보낸 뒤 `https://api.telegram.org/bot<토큰>/getUpdates` 접속 → `"chat":{"id": ...}` |
| `DEFAULT_CITY` | `서울`, `부산`, `서울 강남구` 처럼 자유롭게 |

> 💡 공공데이터포털 키는 **Encoding / Decoding** 두 종류를 주는데, 어느 걸 넣어도 코드가 알아서 처리합니다.
> 💡 키를 방금 발급받았다면 실제로 동작하기까지 **1시간 정도** 걸릴 수 있습니다.

---

## ▶️ 실행하기

```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속.

키가 없어도 서버는 켜지고, 화면에 **무엇이 빠졌는지 한글로 알려줍니다.**

키 없이 메시지 문장만 확인하고 싶다면:

```bash
npm run preview
```

---

## 🪜 개발 단계별 확인 방법

기능 하나하나가 어느 파일에 있고, 잘 도는지 어떻게 확인하는지 정리했습니다.

| 단계 | 담당 파일 | 확인 방법 |
|---|---|---|
| 1. 날씨 API 호출 | `lib/kma.js`, `api/weather.js` | http://localhost:3000/api/weather 에 JSON이 뜬다 |
| 2. 웹에 날씨 표시 | `public/index.html` | 첫 화면에 기온·하늘상태가 보인다 |
| 3. 메시지 만들기 | `lib/message.js` | `npm run preview` 로 4가지 상황의 문장을 본다 |
| 4. 텔레그램 수동 발송 | `lib/telegram.js`, `api/send.js` | `curl -X POST localhost:3000/api/send` → 폰에 메시지 도착 |
| 5. 즉시 테스트 버튼 | `public/index.html` | "지금 바로 보내기" 클릭 → "✅ 발송 완료" |
| 6. 지역 설정 저장 | `lib/regions.js`, `lib/config.js` | `.env.local`의 `DEFAULT_CITY`를 바꾸고 새로고침 |
| 7. Cron 자동화 | `vercel.json` | 배포 후 다음 날 아침 자동 도착 |

---

## 🚀 배포하기 (Vercel)

1. 이 폴더를 GitHub에 올립니다. (`.env.local`과 `api.md`는 자동으로 제외됩니다)
2. [vercel.com](https://vercel.com) → **Add New Project** → 방금 올린 저장소 선택
3. Framework Preset은 **Other** 로 두고 그대로 Deploy
4. 배포 후 **Settings → Environment Variables** 에 키 4개를 넣습니다
5. **Deployments → Redeploy** 로 다시 배포 (환경변수는 재배포해야 반영됩니다)

---

## ⏰ 발송 시간 바꾸기

`vercel.json`의 `schedule` 값을 고칩니다. **UTC 기준**이라 한국 시간에서 9를 빼야 합니다.

```json
{ "crons": [{ "path": "/api/send", "schedule": "0 22 * * *" }] }
```

| 원하는 한국 시간 | schedule 값 |
|---|---|
| 아침 7시 | `0 22 * * *` |
| 아침 8시 | `0 23 * * *` |
| 밤 9시 | `0 12 * * *` |

바꾼 뒤에는 다시 배포해야 적용됩니다.

**무료 플랜 제약**: 하루 1회만 실행 · 최대 1시간 오차 (7시로 설정해도 7~8시 사이 도착).

---

## 🛠 문제 해결

**"api.telegram.org 에 접속할 수 없습니다"**

인터넷은 되는데 텔레그램 서버에만 못 닿는 경우입니다. 국내 일부 통신망·공유기·보안 프로그램이 `api.telegram.org` 를 막습니다. (`core.telegram.org` 같은 다른 텔레그램 주소는 되는데 이것만 안 되는 게 특징입니다.)

- **코드 문제가 아닙니다.** 날씨 조회는 그대로 잘 됩니다.
- **배포하면 해결됩니다.** Vercel 서버는 이 네트워크를 거치지 않습니다.
- 로컬에서 꼭 테스트하려면 **휴대폰 핫스팟**이나 VPN으로 네트워크를 바꿔보세요.

**`TELEGRAM_CHAT_ID` 를 못 구하겠어요**

`getUpdates` 주소가 막혔다면, 텔레그램 앱에서 `@userinfobot` 을 찾아 `/start` 를 보내세요. 답장으로 오는 `Id:` 숫자가 내 chat_id 입니다.

**`.env.local` 을 고쳤는데 안 바뀌어요**

환경변수는 서버가 켜질 때 한 번만 읽습니다. 터미널에서 `Ctrl+C` 로 끄고 `npm run dev` 로 다시 켜세요.

---

## ⚠️ 알아두면 좋은 것

- **`/api/send` 는 누구나 호출할 수 있습니다.** 주소를 아는 사람이 반복 호출하면 나에게 메시지가 계속 올 수 있어요. 혼자 쓰는 MVP라 그대로 뒀습니다. 신경 쓰인다면 심화 과제로 비밀 키 검사를 붙여보세요.
- 기상청 예보는 하루 8번(02, 05, 08, 11, 14, 17, 20, 23시) 발표됩니다. 코드가 자동으로 **가장 최신 발표본**을 골라 씁니다.
- "오늘보다 N도 낮아요" 문구는 오늘 최고기온을 알 수 있을 때만 나옵니다.
