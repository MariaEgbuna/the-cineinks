import type { NextConfig } from "next";

const devOrigin = process.env.DEV_ORIGIN;

const nextConfig: NextConfig = {
  ...(devOrigin ? { allowedDevOrigins: [devOrigin] } : {}),
  outputFileTracingIncludes: {
    "/**": ["./content/posts/**/*"],
  },
  images: {
    // Keep resized images for 31 days, so they are not remade every 4 hours
    minimumCacheTTL: 2678400,
    // Fewer widths means fewer resized copies of each image (7 instead of 15)
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
  },
  async redirects() {
    return [
      {
        source: "/posts/recap-elite-season-1",
        destination: "/posts/recap-elite-season-1-still-the-best",
        permanent: true,
      },
      {
        source: "/posts/review-from-season-1",
        destination: "/posts/review-from-season-1-intrigued",
        permanent: true,
      },
      {
        source: "/posts/review-from-season-2",
        destination: "/posts/review-from-season-2-still-good",
        permanent: true,
      },
            {
        source: "/posts/review-from-season-3",
        destination: "/posts/review-from-season-3-weakest-yet",
        permanent: true,
      },
      {
        source: "/posts/review-from-season-4",
        destination: "/posts/review-from-season-4-better-binged",
        permanent: true,
      },
      {
        source: "/posts/review-dorohedoro-season-1",
        destination: "/posts/review-dorohedoro-season-1-underrated",
        permanent: true,
      },
      {
        source: "/posts/recap-elite-season-2",
        destination: "/posts/recap-elite-season-2-solid-followup",
        permanent: true,
      },
      {
        source: "/posts/recap-elite-season-3",
        destination: "/posts/recap-elite-should-have-ended-season-3",
        permanent: true,
      },
      {
        source: "/posts/recap-elite-season-4",
        destination: "/posts/recap-elite-season-4-awful",
        permanent: true,
      }
    ];
  },
};

export default nextConfig;