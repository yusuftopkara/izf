// instrumentation.ts — sunucu açılırken bir kez çalışır
// Node'a özgü ayarlar ayrı dosyada: edge derlemesi sharp'ı görmesin (Next'in önerdiği yol).
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./instrumentation-node");
}
