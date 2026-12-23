const isDevelopment = process.env.NODE_ENV === "development";

function originFromEnv(value) {
  if (!value || value === "replace_me") return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

const storageConnectSources = [
  originFromEnv(process.env.S3_ENDPOINT),
  originFromEnv(process.env.S3_PUBLIC_BASE_URL),
]
  .filter(Boolean)
  .join(" ");

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${
    isDevelopment ? " 'unsafe-eval'" : ""
  } https://vercel.live https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https: blob:",
  "media-src 'self' data: https: blob:",
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src 'self' https://vercel.live https://challenges.cloudflare.com${
    storageConnectSources ? ` ${storageConnectSources}` : ""
  }`,
  "frame-src 'self' https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  isDevelopment ? "" : "upgrade-insecure-requests",
]
  .filter(Boolean)
  .join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 82, 90],
  },

  // The marketing site is a single 3D document (public/situs + lib/situs).
  // `beforeFiles` lets it take over these URLs while the previous React pages
  // stay in app/ as a fallback: remove this block to bring them back.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/situs/v/:version/:path*", destination: "/situs/:path*" },
        { source: "/", destination: "/situs-halaman/beranda" },
        { source: "/gallery", destination: "/situs-halaman/galeri" },
        {
          source: "/pohon-keluarga",
          destination: "/situs-halaman/pohon-keluarga",
        },
        { source: "/about", destination: "/situs-halaman/tentang" },
        { source: "/contact", destination: "/situs-halaman/kontak" },
      ],
    };
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/situs/:folder(v|font|vendor)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/situs/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        // Apply to all routes
        source: "/:path*",
        headers: [
          // Prevent MIME type sniffing
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // Prevent clickjacking
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          // XSS Protection (legacy browsers)
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          // Referrer policy - don't leak full URL to external sites
          {
            key: "Referrer-Policy",
            value: "no-referrer",
          },
          // Permissions policy - disable unnecessary browser features
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          // Prevent embedding in iframes (same as X-Frame-Options but more modern)
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
          // Enforce HTTPS once the site has been reached over HTTPS.
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },

  // Note: HTTPS enforcement is delegated to the reverse proxy / CDN (Vercel,
  // Cloudflare, Nginx, etc.) rather than Next's redirect config. Handling it
  // here is fragile because Next's `redirects()` cannot cleanly interpolate
  // the request host into the destination URL, and running `next start`
  // directly (without a proxy) ends up crashing on every request.
  //
  // If you deploy to a platform that needs app-level enforcement, set it up
  // there (e.g. via middleware.ts) — don't re-add it here.
};

module.exports = nextConfig;
