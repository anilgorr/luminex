#!/usr/bin/env bash
# Turns the current checkout into a static export in ./out. Destructive: run it on a copy
# (scripts/build-static.sh does) or on a throwaway CI checkout (Netlify runs it via netlify.toml).
# Usage: export-static.sh [production|preview]
set -euo pipefail
MODE=${1:-production}
rm -rf app/api app/preview/page.tsx app/preview/layout.tsx
find app/preview -name 'page.tsx' -delete
cat > next.config.mjs <<'CFG'
/** @type {import("next").NextConfig} */
// Static export with responsive WebP images made at build time (next-image-export-optimizer),
// because static hosting (MilesWeb, Netlify Drop) has no image server.
export default {
  output: "export",
  images: { loader: "custom", imageSizes: [64, 128, 256, 384], deviceSizes: [480, 640, 828, 1080, 1440, 1920] },
  transpilePackages: ["next-image-export-optimizer"],
  env: {
    nextImageExportOptimizer_imageFolderPath: "public/images",
    nextImageExportOptimizer_exportFolderPath: "out",
    nextImageExportOptimizer_quality: "72",
    nextImageExportOptimizer_storePicturesInWEBP: "true",
    nextImageExportOptimizer_exportFolderName: "nextImageExportOptimizer",
    nextImageExportOptimizer_generateAndUseBlurImages: "false",
    nextImageExportOptimizer_remoteImageCacheTTL: "0",
  },
};
CFG
rm -f next.config.js next.config.ts
if [ "$MODE" = production ]; then export NEXT_PUBLIC_SITE_ENV=production; fi
# GA4: pass NEXT_PUBLIC_GA_ID=G-XXXX when running this script to switch tracking on.
npx next build > build.log 2>&1 || { tail -40 build.log; exit 1; }
npx next-image-export-optimizer > optimize.log 2>&1 || { tail -30 optimize.log; exit 1; }
cp scripts/next-static.htaccess out/_next/static/.htaccess
echo "Static export ready in $(pwd)/out"
