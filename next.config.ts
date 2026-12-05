import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90, 95] },
  // Railway'de server modda çalışması için output: 'export' kullanmıyoruz
};

export default nextConfig;
