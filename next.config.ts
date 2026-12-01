import type { NextConfig } from "next";

// STATIC_EXPORT=1 produces a static HTML export for GitHub Pages:
//   STATIC_EXPORT=1 bunx next build   →  ./out  (deployed to the gh-pages branch)
// Base build (dev / standalone production) is untouched.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        basePath: "/poposal",
        distDir: "export-dist",
        images: { unoptimized: true },
      }
    : {
        output: "standalone" as const,
      }),
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
