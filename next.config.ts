import type { NextConfig } from "next";

// Static export for plain static hosting (Apache behind an Nginx cache on the production
// host): `next build` writes the complete site to out/. There is no Node server, so no
// middleware, API routes or image optimization; maintenance mode lives in the server's
// .htaccess instead (deploy/htaccess/root.htaccess).
const nextConfig: NextConfig = {
  output: "export",
  // /pricing/ -> out/pricing/index.html: the directory index serves every route without a
  // rewrite, and the server redirects /pricing to /pricing/.
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
