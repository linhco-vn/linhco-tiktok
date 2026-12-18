// Đối chiếu các ca kiểm tra trong bản bàn giao 18/12 với linhco.vn đang chạy (trang ngày + bộ tính linhco-core).
import fs from "fs";
const G = "https://linhco.vn";
const txt = async (u) => (await fetch(u)).text();
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const ngay = ["2026/12/01", "2026/12/02", "2026/12/05", "2026/12/17", "2026/12/18", "2026/12/22", "2026/12/31", "2027/01/20"];
for (const n of ngay) {
  const t = strip(await txt(`${G}/lich/${n}/`));
  const pick = (re) => (t.match(re) || [])[0] || "–";
  console.log(`\n== ${n}: ${pick(/(Hoàng|Hắc) đạo[^.]{0,30}/)} | ${pick(/[Tt]rực [A-ZĐ][a-zàáảãạâầấẩẫậăằắẳẵặèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]+/)} | ${/Tam Nương/.test(t) ? "Tam Nương" : ""} ${/Nguyệt Kỵ/.test(t) ? "Nguyệt Kỵ" : ""}`);
  const nl = t.match(/Nên làm\s*(.{0,140})/); if (nl) console.log("   Nên làm:", nl[1]);
}
fs.writeFileSync("/tmp/core.mjs", await txt(`${G}/tuvi/linhco-core.mjs`));
const C = await import("/tmp/core.mjs");
const f = (o) => (typeof o === "string" ? JSON.parse(o) : o);
console.log("\nExports:", Object.keys(C).join(", "));
for (const [g, y] of [["NAM", 1990], ["NU", 1990], ["NAM", 1991]]) {
  const c = f(C.tuViChart("", g, 1, 7, y, 0, 2027));
  const yr = c.yearly || c.year || c;
  console.log(`\nTử vi 2027 ${g} ${y}:`, JSON.stringify(yr).slice(0, 400));
}
for (const [k, m] of [["cuoi-hoi", 1], ["cuoi-hoi", 2], ["khai-truong", 1]]) {
  const r = f(C.dayTaskDays(k, 2027, m, 1990));
  const ds = (r.days || r).map((d) => `${d.d ?? d.day}/${m} (âm ${d.ld}/${d.lm}, ${d.truc ?? ""}, ${d.score})`);
  console.log(`\n${k} tháng ${m}/2027 tuổi 1990:`, ds.join("; "));
}
console.log("\nLa bàn nam 1990:", JSON.stringify(f(C.fengShuiPerson(1990, "NAM"))).slice(0, 300));
console.log("La bàn nữ 1963:", JSON.stringify(f(C.fengShuiPerson(1963, "NU"))).slice(0, 300));
console.log("\nÂm 1/1/2027 →", C.lunarToSolar(1, 1, 2027, false), "| âm 1/6 nhuận 2025 →", C.lunarToSolar(1, 6, 2025, true));
