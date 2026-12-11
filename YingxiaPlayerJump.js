// Yingxia 跳 SenPlayer / Lenna for Quantumult X
const url = ($request && $request.url) || "";
try {
  if (url && isVideo(url) && !seenRecently(url)) {
    const enc = encodeURIComponent(url);
    $notify("在 SenPlayer 里播放", hostOf(url), "点此跳转", { "open-url": "senplayer://x-callback-url/play?url=" + enc });
    $notify("在 Lenna 里播放", hostOf(url), "点此跳转", { "open-url": "lenna://x-callback-url/play?url=" + enc });
  }
} catch (e) {}
$done({});
function isVideo(u) {
  const path = u.split("?")[0].toLowerCase();
  if (/\.(ts|m4s|aac|mp3|jpg|jpeg|png|webp|gif|srt|vtt|ass|ssa|key)$/.test(path)) return false;
  return /\.(m3u8|mp4|mkv|mov|avi|flv|webm)$/.test(path);
}
function hostOf(u) { const m = u.match(/^https?:\/\/([^\/]+)/i); return m ? m[1] : ""; }
function seenRecently(u) {
  try {
    const key = "player_jump_seen"; const now = Date.now(); let seen = {};
    try { seen = JSON.parse($persistentStore.read(key) || "{}"); } catch (e) {}
    for (const k of Object.keys(seen)) { if (now - seen[k] > 10 * 60 * 1000) delete seen[k]; }
    if (seen[u]) return true;
    seen[u] = now; $persistentStore.write(JSON.stringify(seen), key); return false;
  } catch (e) { return false; }
}
