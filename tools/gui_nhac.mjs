// Gửi thông báo "Nhắc lịch âm" cho người đã bật trên linhco.vn.
//   node tools/gui_nhac.mjs sang   → 6h30: lịch hôm nay (người chọn nhắc sáng)
//   node tools/gui_nhac.mjs ram    → 19h30: chỉ gửi nếu ngày mai là mùng 1 hoặc rằm (người chọn nhắc mùng 1 – rằm)
// Cần biến môi trường: VAPID_PRIVATE_KEY, STATS_KEY. THU=1 → chỉ in nội dung, không gửi.
import webpush from "web-push";

const GOC = "https://linhco.vn";
const PUB = "BCqJRi-KV4Jbwun_xL8bdYR0pgNy2DnAbjXEx3_M2ScwRepdBijmB86YpXBbg0dbV6tN61_132-T4TqLKZfx8V8";
const loai = process.argv[2];
if (!["sang", "ram"].includes(loai)) { console.error("Dùng: gui_nhac.mjs sang|ram"); process.exit(2); }
const THU = process.env.THU === "1";

const isoVN = (k) => new Date(Date.now() + 7 * 3600e3 + k * 86400e3).toISOString().slice(0, 10);
const tuyet = (u) => (u?.startsWith("http") ? u : GOC + (u || "/")) + ((u || "").includes("?") ? "&" : "?") + "utm_source=nhac";

const hn = await (await fetch(`${GOC}/data/hom-nay.json?t=${Date.now()}`)).json();
const lay = (k) => hn.danhSach.find((x) => x.ngay === isoVN(k));

let tin;
if (loai === "sang") {
  const d = lay(0);
  if (!d) { console.log("hom-nay.json chưa có ngày hôm nay — bỏ qua"); process.exit(0); }
  const [dm] = d.am.split(" ");
  const gio = d.gioTot.slice(0, 3).join(", ");
  tin = {
    title: `${d.thu} – âm lịch ${dm} · ${d.loai}`,
    body: [d.canChi, gio && `Giờ tốt: ${gio}`, d.nen.length && `Nên: ${d.nen.join(", ")}`].filter(Boolean).join("\n"),
    url: tuyet(d.link), tag: "sang-" + d.ngay,
  };
} else {
  const d = lay(1);
  const ngayAm = d ? Number(d.am.split("/")[0]) : 0;
  if (ngayAm !== 1 && ngayAm !== 15) { console.log("Mai không phải mùng 1 / rằm — không gửi"); process.exit(0); }
  const thang = d.am.split(" ")[0].split("/").slice(1).join("/");
  const ten = ngayAm === 1 ? `mùng 1 tháng ${thang}` : `rằm tháng ${thang}`;
  tin = {
    title: `Ngày mai là ${ten} âm lịch`,
    body: `Chuẩn bị lễ cúng ${ngayAm === 1 ? "mùng 1" : "rằm"}: mâm lễ, văn khấn và giờ tốt.`,
    url: tuyet("/van-khan/ram_gia_tien/"), tag: "ram-" + d.ngay,
  };
}
console.log("Nội dung:", JSON.stringify(tin, null, 1));
if (THU) process.exit(0);

const key = process.env.STATS_KEY?.trim(), priv = process.env.VAPID_PRIVATE_KEY?.trim();
if (!key || !priv) { console.error("Thiếu STATS_KEY hoặc VAPID_PRIVATE_KEY"); process.exit(1); }
webpush.setVapidDetails("mailto:applinhco@gmail.com", PUB, priv);

const r = await fetch(`${GOC}/api/nhac`, { headers: { "x-stats-key": key } });
if (!r.ok) { console.error("Không lấy được danh sách:", r.status); process.exit(1); }
const ds = (await r.json()).ds.filter((x) => x[loai] === 1);
const het = [];
let ok = 0, loi = 0;
const payload = JSON.stringify(tin);
for (let i = 0; i < ds.length; i += 20) {
  await Promise.all(ds.slice(i, i + 20).map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 6 * 3600, urgency: "normal", topic: loai });
      ok++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) het.push(s.endpoint); else { loi++; console.error("Lỗi", e.statusCode, String(e.body || e.message).slice(0, 120)); }
    }
  }));
}
if (het.length) {
  const x = await fetch(`${GOC}/api/nhac?xoa=1`, { method: "POST", headers: { "x-stats-key": key, "content-type": "application/json" }, body: JSON.stringify({ endpoints: het }) });
  console.log("Xóa địa chỉ hết hạn:", het.length, x.status);
}
console.log(`Đã gửi ${ok}/${ds.length}, lỗi ${loi}, hết hạn ${het.length}`);
