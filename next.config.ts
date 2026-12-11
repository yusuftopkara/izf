import type { NextConfig } from "next";

// Bellek kuralı (11 Aralık 2026): bellekte yalnız gerekeni tut.
//  - Next'in sayfa/veri önbelleği bellekte en fazla 16 MB (varsayılan 50 MB).
//  - Görsel küçültücünün (sharp) bellek önbelleği instrumentation-node.ts'de kapalı.
//  - Başlatma: --max-old-space-size=384 (package.json), Railway'de MALLOC_ARENA_MAX=2.
const nextConfig: NextConfig = {
  images: { qualities: [75, 90, 95] },
  cacheMaxMemorySize: 16 * 1024 * 1024,
  // Railway'de server modda çalışması için output: 'export' kullanmıyoruz
};

export default nextConfig;
