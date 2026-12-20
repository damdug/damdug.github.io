import { defineMiddleware } from 'astro:middleware';

// Basic security headers on every page. Vercel already sends HSTS.
// A Content-Security-Policy is deliberately not set here yet: it needs the
// Google Fonts allowance (or self-hosted fonts) and a preview test first.
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const set = (name: string, value: string) => {
    if (!response.headers.has(name)) response.headers.set(name, value);
  };
  set('X-Content-Type-Options', 'nosniff');
  set('Referrer-Policy', 'strict-origin-when-cross-origin');
  set('X-Frame-Options', 'DENY');
  set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return response;
});
