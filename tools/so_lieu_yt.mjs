// Lấy số liệu các video gần nhất của kênh YouTube (chỉ đọc, không in token).
// Dùng: node tools/so_lieu_yt.mjs <số video, mặc định 40> > so-lieu.json
// Biến môi trường: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
const N = Math.min(100, Number(process.argv[2]) || 40);
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
const tok = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: "refresh_token" }) })).json();
if (!tok.access_token) { console.error("Không lấy được quyền YouTube"); process.exit(1); }
const H = { Authorization: `Bearer ${tok.access_token}` };
const get = async (u) => { const r = await fetch(u, { headers: H }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error?.message || String(r.status)); return j; };
const ch = (await get("https://www.googleapis.com/youtube/v3/channels?part=contentDetails,statistics&mine=true")).items[0];
const up = ch.contentDetails.relatedPlaylists.uploads;
let ids = [], pt = "";
while (ids.length < N) {
  const p = await get(`https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=${up}${pt ? "&pageToken=" + pt : ""}`);
  ids.push(...p.items.map((x) => x.contentDetails.videoId));
  if (!(pt = p.nextPageToken)) break;
}
ids = ids.slice(0, N);
const vids = [];
for (let i = 0; i < ids.length; i += 50) {
  const v = await get(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails,status&id=${ids.slice(i, i + 50).join(",")}`);
  vids.push(...v.items);
}
const out = { kenh: { sub: ch.statistics.subscriberCount, view: ch.statistics.viewCount, so_video: ch.statistics.videoCount }, video: [], loi: [] };
const pub = vids.filter((v) => v.status.privacyStatus === "public");
const A = "https://youtubeanalytics.googleapis.com/v2/reports?ids=channel==MINE";
const den = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
let an = {};
try {
  const m = "views,engagedViews,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained";
  const r = await get(`${A}&startDate=2026-01-01&endDate=${den}&metrics=${m}&dimensions=video&filters=video==${pub.map((v) => v.id).join(",")}&maxResults=200`);
  const cols = r.columnHeaders.map((c) => c.name);
  for (const row of r.rows || []) an[row[0]] = Object.fromEntries(cols.map((c, k) => [c, row[k]]));
} catch (e) { out.loi.push("analytics: " + e.message); }
for (const v of pub) {
  const o = { id: v.id, tieu_de: v.snippet.title, dang: v.snippet.publishedAt, dai: v.contentDetails.duration, view: +v.statistics.viewCount || 0, like: +v.statistics.likeCount || 0, binh_luan: +v.statistics.commentCount || 0, ...(an[v.id] ? { an: an[v.id] } : {}) };
  if (!out.loi.length) {
    try { // đường giữ chân: tỉ lệ người còn xem ở mỗi 1% thời lượng
      const r = await get(`${A}&startDate=2026-01-01&endDate=${den}&metrics=audienceWatchRatio,relativeRetentionPerformance&dimensions=elapsedVideoTimeRatio&filters=video==${v.id}`);
      o.giu_chan = (r.rows || []).map((x) => [x[0], +x[1].toFixed(3), +(x[2] ?? 0).toFixed(3)]);
    } catch (e) { o.giu_chan_loi = e.message; }
    try { // view theo từng ngày (ngày theo giờ Thái Bình Dương của YouTube Analytics, dữ liệu trễ 1–2 ngày)
      const r = await get(`${A}&startDate=${v.snippet.publishedAt.slice(0, 10)}&endDate=${den}&metrics=views&dimensions=day&sort=day&filters=video==${v.id}`);
      o.theo_ngay = r.rows || [];
    } catch (e) { o.theo_ngay_loi = e.message; }
    try { // nguồn lượt xem của riêng video này
      const r = await get(`${A}&startDate=${v.snippet.publishedAt.slice(0, 10)}&endDate=${den}&metrics=views,engagedViews&dimensions=insightTrafficSourceType&sort=-views&filters=video==${v.id}`);
      o.nguon = r.rows || [];
    } catch (e) { o.nguon_loi = e.message; }
  }
  out.video.push(o);
}
try { // nguồn view của cả kênh 28 ngày
  const r = await get(`${A}&startDate=${new Date(Date.now() - 28 * 864e5).toISOString().slice(0, 10)}&endDate=${den}&metrics=views&dimensions=insightTrafficSourceType&sort=-views`);
  out.nguon_view_28_ngay = r.rows;
} catch (e) { out.loi.push("nguồn: " + e.message); }
try { // tuổi, giới tính người xem
  const r = await get(`${A}&startDate=2026-01-01&endDate=${den}&metrics=viewerPercentage&dimensions=ageGroup,gender`);
  out.nguoi_xem = r.rows;
} catch (e) { out.loi.push("người xem: " + e.message); }
console.log(JSON.stringify(out));
console.error(`Xong: ${out.video.length} video công khai, có analytics: ${Object.keys(an).length}, lỗi: ${out.loi.join(" | ") || "không"}`);
