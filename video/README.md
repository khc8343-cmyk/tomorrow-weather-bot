# 🎬 제품 소개 영상 (Remotion)

"내일 날씨 알림 봇"을 소개하는 25초짜리 영상입니다.
React 코드로 영상을 만드는 [Remotion](https://remotion.dev)을 씁니다.

**결과물**: `out/product-intro.mp4` (1920×1080, 30fps, 25초)

---

## 실행

```bash
cd video
npm install

npm run studio   # 브라우저에서 미리보기 (수정하면 바로 반영)
npm run render   # out/product-intro.mp4 로 저장
npm run still    # 썸네일 한 장만 뽑기
```

`npm run studio` 를 쓰면 타임라인을 앞뒤로 움직이며 확인할 수 있어서 수정할 때 편합니다.

---

## 장면 구성

| # | 장면 | 시간 | 파일 |
|---|---|---|---|
| 1 | 문제 제기 — "오늘도 우산을 안 챙겼다" | 0~5초 | `scenes/Problem.jsx` |
| 2 | 제품 이름 등장 | 5~9초 | `scenes/Title.jsx` |
| 3 | 동작 방식 3단계 | 9~15초 | `scenes/Flow.jsx` |
| 4 | 실제 도착 메시지 (폰 목업) | 15~20초 | `scenes/Message.jsx` |
| 5 | 특징 4가지 | 20~23초 | `scenes/Features.jsx` |
| 6 | 마무리 | 23~25초 | `scenes/Outro.jsx` |

---

## 고치고 싶을 때

| 하고 싶은 것 | 고칠 곳 |
|---|---|
| 장면 길이 조절 | `src/theme.js` 의 `SCENES` (숫자는 프레임, 30 = 1초) |
| 색 바꾸기 | `src/theme.js` 의 `C` |
| 문구 바꾸기 | `src/scenes/` 안의 해당 파일 |
| 화면 크기·전체 길이 | `src/Root.jsx` 의 `Composition` |

> ⚠️ 장면 길이를 바꿨다면 `theme.js` 의 `from` 값들과 `TOTAL_FRAMES` 도 같이 맞춰주세요.
> (`from` = 앞 장면들의 길이 합)

---

## 알아둘 점

- **이모지 색상**: 유니코드상 기본이 '텍스트'인 이모지(🌤️ 🗄️ 🛰️ 등)는 뒤에 U+FE0F를 붙여야 컬러로 나옵니다. 안 붙이면 흑백으로 렌더링됩니다.
- **국기 이모지**(🇰🇷 등)는 Windows Chrome에서 글자("KR")로 나오므로 쓰지 않았습니다.
- **폰트**: Noto Sans KR을 Google Fonts에서 불러옵니다. 렌더링할 때 인터넷 연결이 필요합니다.
- **Remotion 라이선스**: 개인·학습용은 무료입니다. 직원 4명 이상 회사에서 쓰려면 별도 라이선스가 필요합니다. ([remotion.dev/license](https://remotion.dev/license))
- 이 폴더는 `.vercelignore` 에 등록되어 있어서 **배포에는 포함되지 않습니다.**
