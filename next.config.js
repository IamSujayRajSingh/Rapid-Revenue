const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare');

const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Preferred host is www (see SITE.url). Requests that reach this Worker on the bare domain
      // are sent permanently to the same path and query on www. Takes effect only once the apex
      // domain routes to this Worker (see docs/seo/MANUAL_ACTIONS_REQUIRED.md).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'therapidrevenue.in' }],
        destination: 'https://www.therapidrevenue.in/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *;" },
          { key: "Access-Control-Allow-Origin", value: process.env.CORS_ORIGINS || "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

// Makes the Cloudflare bindings from wrangler.jsonc (the D1 database) available to `next dev`.
initOpenNextCloudflareForDev();
