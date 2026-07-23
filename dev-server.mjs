// 내 컴퓨터에서 테스트하기 위한 아주 작은 서버입니다.
// Vercel에 올리면 이 파일은 쓰이지 않습니다. (Vercel이 알아서 같은 역할을 해줍니다)
//
// 실행:  npm run dev   ->  http://localhost:3000

import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

// 주소 -> 실행할 파일
const API_ROUTES = {
  '/api/weather': './api/weather.js',
  '/api/send': './api/send.js',
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

/** Vercel의 res.status().json() 을 흉내 냅니다. */
function decorate(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (obj) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(obj));
    return res;
  };
  return res;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // 1) /api/... 요청이면 해당 함수를 실행
  const route = API_ROUTES[pathname.replace(/\/$/, '')];
  if (route) {
    try {
      const mod = await import(route);
      await mod.default(req, decorate(res));
    } catch (err) {
      decorate(res).status(500).json({ ok: false, error: err.message });
    }
    return;
  }

  // 2) 나머지는 public 폴더의 파일을 그대로 보여줌
  const filePath = path.join(ROOT, 'public', pathname === '/' ? 'index.html' : pathname);
  try {
    const file = await readFile(filePath);
    res.setHeader('Content-Type', MIME[path.extname(filePath)] || 'text/plain; charset=utf-8');
    res.end(file);
  } catch {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`\n  ✅ 서버 실행 중 →  http://localhost:${PORT}\n`);
  console.log(`     날씨 확인   →  http://localhost:${PORT}/api/weather`);
  console.log(`     지역 설정   →  DEFAULT_CITY = ${process.env.DEFAULT_CITY || '서울(기본값)'}\n`);
});
