// In thứ hạng các công cụ trên trang chủ theo lượt xem 30 ngày (chỉ in thứ tự, không in số), để chọn ô "Hay dùng".
const key = process.env.STATS_KEY?.trim();
if (!key) { console.error("Thiếu STATS_KEY"); process.exit(1); }
const r = await fetch("https://linhco.vn/api/thong-ke", { headers: { "x-stats-key": key } });
if (!r.ok) { console.error("Lỗi", r.status); process.exit(1); }
const { rows } = await r.json();
const O = { "/tu-vi/": "Lập lá số", "/lich/chon-ngay/": "Chọn ngày tốt", "/lich/": "Lịch tháng", "/doi-ngay/": "Đổi ngày", "/van-khan/": "Văn khấn", "/tam-linh/sam-le/": "Sắm lễ",
  "/giai-mong/": "Giải mộng", "/tam-linh/xin-xam/": "Xin xăm", "/tam-linh/cung-sao/": "Cúng sao", "/xem-tuoi/cuoi/": "Tuổi cưới", "/xem-tuoi/lam-nha/": "Tuổi làm nhà",
  "/xem-tuoi/hop-tac/": "Hợp tác", "/xem-tuoi/mau-hop-menh/": "Màu hợp mệnh", "/xem-tuoi/so-dep/": "Số đẹp", "/phong-thuy/la-ban/": "La bàn", "/phong-thuy/huong-nha/": "Hướng nhà", "/tet-2027/": "Tết 2027" };
const xem = new Map(), dung = new Map();
for (const x of rows) {
  if (x.ev.startsWith("xem:")) { const p = x.ev.slice(4); const k = Object.keys(O).find((o) => p === o || (o !== "/lich/" && o !== "/van-khan/" && p.startsWith(o)) || (o === "/van-khan/" && p.startsWith("/van-khan/"))); if (k) xem.set(k, (xem.get(k) ?? 0) + x.n); }
  if (x.ev.startsWith("dung:")) dung.set(x.ev.slice(5), (dung.get(x.ev.slice(5)) ?? 0) + x.n);
}
console.log("Xếp hạng lượt xem 30 ngày (cao → thấp):");
[...xem.entries()].sort((a, b) => b[1] - a[1]).forEach(([k], i) => console.log(`${i + 1}. ${O[k]} (${k})`));
console.log("Xếp hạng sự kiện dùng công cụ:");
[...dung.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15).forEach(([k], i) => console.log(`${i + 1}. ${k}`));
