// 从核对后台导出「已核准」的期，生成 approved.json（pid → {label,season,ep,approved,blocks}）
// 由 GitHub Actions 定时运行；本地也可手动跑：node export.mjs
import { writeFileSync } from "node:fs";

const API = "https://lfny.agtamts.uk/api/export";
const res = await fetch(API);
if (!res.ok) { console.error("导出失败 HTTP", res.status); process.exit(1); }
const eps = await res.json();

const out = {};
for (const e of eps) {
  if (!e.pid) continue;
  const blocks = [];
  let cur = null;
  for (const r of e.rows) {
    const key = `${r.segment_id ?? ""}:${r.wiki}\u0000${r.cat}\u0000${r.grp}\u0000${r.extra ? 1 : 0}`;
    if (!cur || cur.key !== key) {
      cur = { key, wiki: r.wiki, cat: r.cat, group: r.extra ? 3 : (r.grp || 0), videos: [] };
      if (r.extra) cur.extra = true;
      blocks.push(cur);
    }
    if (r.vid) cur.videos.push({ vid: r.vid, title: r.title || r.vid });
  }
  out[e.pid] = {
    label: `S${e.season}E${e.ep}`,
    season: e.season,
    ep: e.ep,
    approved: true,
    blocks: blocks.map(({ key, ...b }) => b),
  };
}

writeFileSync("approved.json", JSON.stringify(out));
const videos = Object.values(out).reduce((n, e) => n + e.blocks.reduce((m, b) => m + b.videos.length, 0), 0);
console.log(`approved.json: ${Object.keys(out).length} 期 / ${videos} 视频`);
