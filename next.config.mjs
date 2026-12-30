import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin();
/** @type {import('next').NextConfig} */
const scriptSources = [
  "'self'",
  "'unsafe-inline'",
  ...(process.env.NODE_ENV === 'development' ? ["'unsafe-eval'"] : []),
  'https://www.googletagmanager.com',
  'https://www.google-analytics.com',
].join(' ');

const isPreviewDeployment = ['preview', 'development'].includes(process.env.VERCEL_ENV ?? '');

const robotsHeader = {
  key: 'X-Robots-Tag',
  value: isPreviewDeployment ? 'noindex, nofollow' : 'index, follow',
};

const securityHeaders = [
  robotsHeader,
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src ${scriptSources}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com",
      "font-src 'self'",
      "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.googletagmanager.com",
      "frame-ancestors 'self'",
      "frame-src 'self' https://www.youtube-nocookie.com",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      'upgrade-insecure-requests',
    ].join('; '),
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/conteudo/:path*',
        headers: [{ key: 'X-Robots-Tag', value: isPreviewDeployment ? 'noindex, nofollow' : 'noindex, follow' }],
      },
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/a-nexallog', destination: '/', permanent: true },
      { source: '/sobre', destination: '/#a-nexallog', permanent: true },
      { source: '/quem-somos', destination: '/#a-nexallog', permanent: true },
      { source: '/d90', destination: '/metodologia', permanent: true },
      { source: '/programa-d90', destination: '/metodologia', permanent: true },
      { source: '/servicos', destination: '/solucoes', permanent: true },
      { source: '/contato-nexallog', destination: '/contato', permanent: true },
      { source: '/privacidade', destination: '/politica-de-privacidade', permanent: true },
      { source: '/termos', destination: '/termos-de-uso', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
