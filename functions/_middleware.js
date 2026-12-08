// Cloudflare Pages Functions 中间件：Basic Auth 兜底访问控制。
// 用法：在 Cloudflare Pages 项目里设置环境变量 BASIC_USER / BASIC_PASS。
// 若改用 Cloudflare Access，删除本文件即可（Access 在边缘层拦截，更稳）。

function unauthorized() {
  return new Response('需要登录', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="lifelong-investor", charset="UTF-8"',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequest({ request, next, env }) {
  const expectedUser = env.BASIC_USER;
  const expectedPass = env.BASIC_PASS;

  // 未配置变量时放行，方便本地 astro dev / preview
  if (!expectedUser || !expectedPass) return next();

  const header = request.headers.get('Authorization') || '';
  if (!header.startsWith('Basic ')) return unauthorized();

  let decoded = '';
  try {
    decoded = atob(header.slice(6));
  } catch {
    return unauthorized();
  }

  const sep = decoded.indexOf(':');
  if (sep < 0) return unauthorized();

  const user = decoded.slice(0, sep);
  const pass = decoded.slice(sep + 1);

  if (!timingSafeEqual(user, expectedUser) || !timingSafeEqual(pass, expectedPass)) {
    return unauthorized();
  }

  const response = await next();
  const out = new Response(response.body, response);
  // 认证通过的页面不缓存到公网，避免退登后仍能刷出内容
  out.headers.set('Cache-Control', 'private, max-age=0, must-revalidate');
  return out;
}

// 定长比较，避免时序差异泄露长度信息
function timingSafeEqual(a, b) {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}
