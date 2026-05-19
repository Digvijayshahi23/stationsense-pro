import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlProxy = createMiddleware(routing);

// Simple in-memory store for rate limiting (Edge compatible)
// Note: In a serverless/edge environment this state resets often and is isolated per instance.
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 60; // Max 60 requests per minute per IP

export const proxy = (request: NextRequest) => {
  const ip = (request as any).ip ?? request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const path = request.nextUrl.pathname;

  // Determine base response
  const isApiRoute = path.startsWith('/api/');
  const response = isApiRoute ? NextResponse.next() : intlProxy(request);

  // 1. Add standard security headers to ALL responses
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

  // 2. IP-based Rate Limiting strictly for API routes
  if (isApiRoute) {
    const now = Date.now();
    const windowStart = now - RATE_LIMIT_WINDOW;

    // Periodically clean up old entries
    if (Math.random() < 0.1) {
      for (const [key, data] of rateLimitMap.entries()) {
        if (data.timestamp < windowStart) {
          rateLimitMap.delete(key);
        }
      }
    }

    const currentData = rateLimitMap.get(ip) || { count: 0, timestamp: now };

    if (currentData.timestamp < windowStart) {
      currentData.count = 0;
      currentData.timestamp = now;
    }

    currentData.count++;
    rateLimitMap.set(ip, currentData);

    // Provide Rate Limit Headers for visibility
    response.headers.set('X-RateLimit-Limit', MAX_REQUESTS.toString());
    response.headers.set('X-RateLimit-Remaining', Math.max(0, MAX_REQUESTS - currentData.count).toString());

    // Deny request if limit exceeded
    if (currentData.count > MAX_REQUESTS) {
      return new NextResponse(
        JSON.stringify({
          error: 'Rate limit exceeded.',
          message: 'Too many requests detected from this IP. Please wait a moment before trying again.',
          retryAfter: 60
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60'
          }
        }
      );
    }
  }

  return response;
};

export const config = {
  // Match both API routes and internationalized pages, skip static assets
  matcher: ['/((?!_next|_vercel|.*\\..*).*)']
};
