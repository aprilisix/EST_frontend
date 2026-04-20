import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  output: "standalone",

  async redirects() {
    return [
      {
        source: '/HREST/estaff/:path*',
        destination: '/HREST/E-Staff/:path*',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;