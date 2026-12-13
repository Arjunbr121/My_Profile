import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old Work page is now a part of the home page, so old links still land in the right place.
  async redirects() {
    return [{ source: "/work", destination: "/#work", permanent: false }];
  },
};

export default nextConfig;
