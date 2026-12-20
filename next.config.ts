import type { NextConfig } from "next";

/**
 * Cabeçalhos de segurança HTTP aplicados a todas as rotas.
 * Em desenvolvimento a CSP é mais permissiva para não atrapalhar o
 * hot-reload; em produção ela é mais restritiva.
 */
const isProduction = process.env.NODE_ENV === "production";

/** Export estático (HTML puro) quando NEXT_STATIC_EXPORT=1. */
const isExport = process.env.NEXT_STATIC_EXPORT === "1";

const contentSecurityPolicy = [
  "default-src 'self'",
  isProduction
    ? "script-src 'self' 'unsafe-inline'"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

const nextConfig: NextConfig = {
  // Cache Components e Partial Prefetching não são compatíveis com
  // `output: "export"` (docs/app/guides/static-exports.md) — mantidos
  // desligados para o build normal e o export usarem o mesmo código.
  cacheComponents: false,
  partialPrefetching: false,
  poweredByHeader: false,
  reactStrictMode: true,
  // Export estático: NEXT_STATIC_EXPORT=1 gera HTML puro em `out/`.
  ...(isExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isExport
    ? {}
    : {
        headers: async () => [
          {
            source: "/:path*",
            headers: securityHeaders,
          },
        ],
      }),
};

export default nextConfig;
