
import type { NextConfig } from "next";

const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

/*
 * Security headers for the blog studio page and its sign-in endpoint (decision.md D032).
 * The paths repeat components/blog-studio/paths.ts.
 */
const studioSecurityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: sanityProjectId
      ? [
          {
            protocol: "https",
            hostname: "cdn.sanity.io",
            port: "",
            pathname: `/images/${sanityProjectId}/**`,
            search: "",
          },
        ]
      : [],
  },

  // SEO: Permanent redirects for merged pages.
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/services/crm-implementation",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/platforms",
        permanent: true,
      },
      {
        source: "/industries/fitness-wellness",
        destination: "/platforms/mindbody",
        permanent: true,
      },
      {
        source: "/industries/nonprofits",
        destination: "/platforms/bloomerang",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/sk-studio-ufn5xdafhll7",
        headers: studioSecurityHeaders,
      },
      {
        source: "/api/sk-studio-ufn5xdafhll7/:path*",
        headers: studioSecurityHeaders,
      },
    ];
  },

  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
