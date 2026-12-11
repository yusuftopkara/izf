// instrumentation-node.ts — yalnız Node çalışma ortamında
// Bellek kuralı (11 Aralık 2026): görsel küçültücü (sharp/libvips) kendi önbelleğini bellekte tutmasın ve
// aynı anda tek görsel işlesin. Küçültülmüş görseller zaten diskte (.next/cache/images) duruyor.
import sharp from "sharp";

try {
  sharp.cache(false);
  sharp.concurrency(1);
} catch (e) {
  console.error("sharp ayarlanamadı:", e);
}
