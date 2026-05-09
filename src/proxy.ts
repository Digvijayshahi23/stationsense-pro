import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

const intlProxy = createMiddleware(routing);

export const proxy = (request: any) => {
  return intlProxy(request);
};

export const config = {
  // Match all pathnames except for
  // - API routes
  // - Static files (_next, images, etc.)
  // - Metadata files (favicon, robots, etc.)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
