// Gửi thông báo "Nhắc lịch âm" cho người đã bật trên linhco.vn.
//   node tools/gui_nhac.mjs sang   → 6h30: lịch hôm nay (người chọn nhắc sáng)
//   node tools/gui_nhac.mjs ram    → 19h30: lễ Tết ngày mai, mùng 1/rằm ngày mai, ngày giỗ (còn 3 ngày / ngày mai) theo sổ giỗ tài khoản
// Cần biến môi trường: VAPID_PRIVATE_KEY, STATS_KEY. THU=1 → chỉ in nội dung, không gửi.
import webpush from "web-push";

const GOC = "https://linhco.vn";
const PUB = "BCqJRi-KV4Jbwun_xL8bdYR0pgNy2DnAbjXEx3_M2ScwRepdBijmB86YpXBbg0dbV6tN61_132-T4TqLKZfx8V8";
const loai = process.argv[2];
if (!["sang", "ram"].includes(loai)) { console.error("Dùng: gui_nhac.mjs sang|ram"); process.exit(2); }
const THU = process.env.THU === "1";

const isoVN = (k) => new Date(Date.now() + 7 * 3600e3 + k * 86400e3).toISOString().slice(0, 10);
const tuyet = (u, loai = "khong") => (u?.startsWith("http") ? u : GOC + (u || "/")) + ((u || "").includes("?") ? "&" : "?") + "utm_source=nhac&utm_medium=" + loai;

const hn = await (await fetch(`${GOC}/data/hom-nay.json?t=${Date.now()}`)).json();
const lay = (k) => hn.danhSach.find((x) => x.ngay === isoVN(k));

// Mỗi người một danh sách tin (buổi tối có thể vừa lễ vừa giỗ).
const tinChung = []; // [{ dk: (sub) => bool, tin }]
let tinGio = null;   // (sub, soGio) => [tin]
if (loai === "sang") {
  const d = lay(0);
  if (!d) { console.log("hom-nay.json chưa có ngày hôm nay — bỏ qua"); process.exit(0); }
  const [dm] = d.am.split(" ");
  const gio = d.gioTot.slice(0, 3).join(", ");
  tinChung.push({ dk: (s) => s.sang === 1, tin: {
    title: `${d.thu} – âm lịch ${dm} · ${d.loai}`,
    body: [d.canChi, gio && `Giờ tốt: ${gio}`, d.nen.length && `Nên: ${d.nen.join(", ")}`].filter(Boolean).join("\n"),
    url: tuyet(d.link, "sang"), tag: "sang-" + d.ngay,
  } });
} else {
  // Buổi tối: lễ Tết ngày mai, mùng 1/rằm ngày mai, ngày giỗ (còn 3 ngày, và ngày mai).
  const st = hn.sapToi || [];
  const mai = st[1];
  if (!mai) { console.log("hom-nay.json thiếu sapToi — bỏ qua"); process.exit(0); }
  const thangTen = (m) => (m === 1 ? "Giêng" : m === 12 ? "Chạp" : String(m));
  if (mai.le) {
    tinChung.push({ dk: (s) => s.le === 1, tin: {
      title: `Ngày mai: ${mai.le.ten}`,
      body: `${mai.le.tieuDe}. Chuẩn bị mâm lễ, văn khấn và giờ tốt.`,
      url: tuyet(mai.le.vanKhan ? `/van-khan/${mai.le.vanKhan}/` : "/van-khan/", "le"), tag: "le-" + mai.ngay,
    } });
  }
  if (!mai.nhuan && (mai.d === 1 || mai.d === 15)) {
    const ten = mai.d === 1 ? `mùng 1 tháng ${thangTen(mai.m)}` : `rằm tháng ${thangTen(mai.m)}`;
    // Ngày mai đã có tin lễ (vd rằm tháng Giêng) thì người bật lễ không nhận thêm tin rằm trùng.
    tinChung.push({ dk: (s) => s.ram === 1 && !(mai.le && s.le === 1), tin: {
      title: `Ngày mai là ${ten} âm lịch`,
      body: `Chuẩn bị lễ cúng ${mai.d === 1 ? "mùng 1" : "rằm"}: mâm lễ, văn khấn và giờ tốt.`,
      url: tuyet("/van-khan/ram_gia_tien/", "ram"), tag: "ram-" + mai.ngay,
    } });
  }
  // Ngày giỗ rơi vào ngày T không (âm lịch: tháng không nhuận; giỗ ngày 30 mà tháng thiếu thì giỗ ngày 29).
  const trung = (g, T) => {
    if (!T) return false;
    const am = g.kind !== "SOLAR" && g.d && g.m && !T.nhuan && T.m === g.m && (T.d === g.d || (g.d === 30 && T.d === 29 && T.cuoiThang));
    const duong = (g.kind === "SOLAR" || g.kind === "BOTH") && g.sd && g.sm && T.sd === g.sd && T.sm === g.sm;
    return !!(am || duong);
  };
  const nam = Number(mai.ngay.slice(0, 4));
  tinGio = (sub, so) => {
    const out = [];
    for (const g of so || []) {
      if (typeof g?.name !== "string") continue;
      const ten = g.name.slice(0, 60);
      const dauHet = g.nam ? (nam - g.nam === 1 ? " (giỗ đầu)" : nam - g.nam === 2 ? " (giỗ hết)" : "") : "";
      const vk = g.nam && nam - g.nam === 1 ? "/van-khan/gio_dau/" : "/van-khan/gio_chinh/";
      if (trung(g, st[1])) out.push({ title: `Ngày mai là giỗ ${ten}${dauHet}`, body: `Giỗ ngày ${st[1].d}/${st[1].m} âm lịch. Tối nay là lễ tiên thường: xem văn khấn và giờ tốt.`, url: tuyet(vk, "gio"), tag: `gio-${st[1].ngay}-${ten}` });
      else if (trung(g, st[3])) out.push({ title: `Còn 3 ngày nữa là giỗ ${ten}${dauHet}`, body: `Giỗ ngày ${st[3].d}/${st[3].m} âm lịch (${st[3].ngay.split("-").reverse().join("/")}). Kịp báo người nhà và sắm lễ.`, url: tuyet(vk, "gio"), tag: `gio3-${st[3].ngay}-${ten}` });
    }
    return out;
  };
}
console.log("Tin chung:", JSON.stringify(tinChung.map((x) => x.tin), null, 1));
if (THU && !tinGio) process.exit(0);

const key = process.env.STATS_KEY?.trim(), priv = process.env.VAPID_PRIVATE_KEY?.trim();
if (!key || !priv) { console.error("Thiếu STATS_KEY hoặc VAPID_PRIVATE_KEY"); process.exit(1); }
webpush.setVapidDetails("mailto:applinhco@gmail.com", PUB, priv);

const r = await fetch(`${GOC}/api/nhac`, { headers: { "x-stats-key": key } });
if (!r.ok) { console.error("Không lấy được danh sách:", r.status); process.exit(1); }
const { ds, soGio = {} } = await r.json();
const viec = []; // [sub, tin]
for (const s of ds) {
  for (const c of tinChung) if (c.dk(s)) viec.push([s, c.tin]);
  if (tinGio && s.gio === 1 && s.user_id) for (const t of tinGio(s, soGio[String(s.user_id)])) viec.push([s, t]);
}
console.log(`Sẽ gửi ${viec.length} tin cho ${new Set(viec.map(([s]) => s.endpoint)).size} máy (giỗ: ${viec.filter(([, t]) => t.tag.startsWith("gio")).length})`);
if (THU) process.exit(0);
const het = new Set();
let ok = 0, loi = 0;
for (let i = 0; i < viec.length; i += 20) {
  await Promise.all(viec.slice(i, i + 20).map(async ([s, tin]) => {
    if (het.has(s.endpoint)) return;
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(tin), { TTL: 6 * 3600, urgency: "normal" });
      ok++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) het.add(s.endpoint); else { loi++; console.error("Lỗi", e.statusCode, String(e.body || e.message).slice(0, 120)); }
    }
  }));
}
if (het.size) {
  const x = await fetch(`${GOC}/api/nhac?xoa=1`, { method: "POST", headers: { "x-stats-key": key, "content-type": "application/json" }, body: JSON.stringify({ endpoints: [...het] }) });
  console.log("Xóa địa chỉ hết hạn:", het.size, x.status);
}
console.log(`Đã gửi ${ok}/${viec.length} tin, lỗi ${loi}, hết hạn ${het.size}`);
