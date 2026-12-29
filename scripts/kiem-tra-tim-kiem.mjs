// Kiểm tra bộ tìm kiếm và quiz tư vấn máy bằng những câu khách hay gõ.
// Chạy: node --experimental-strip-types --no-warnings scripts/kiem-tra-tim-kiem.mjs
import { register } from "node:module";

const root = new URL("../", import.meta.url).href;
register(
  "data:text/javascript," +
    encodeURIComponent(`export const resolve = (s, c, next) =>
      next(s.startsWith("@/") ? ${JSON.stringify(root)} + s.slice(2) + ".ts" : s, c);`),
);
const { searchDocs } = await import("../lib/search-index.ts");
const { BUDGET_OPTIONS, suggest } = await import("../lib/phone-advisor.ts");
const { priceToNumber } = await import("../data/products.ts");

let failed = 0;
const check = (ok, label, got) => {
  if (!ok) failed++;
  if (!ok) console.log(`SAI  ${label}\n     ra: ${got}`);
};

// [câu gõ, id phải đứng đầu, có khớp hẳn không]
const first = [
  ["iphone 15", "product-iphone-15-lock"],
  ["iphone15", "product-iphone-15-lock"],
  ["ip15", "product-iphone-15-lock"],
  ["15prm", "product-iphone-15-pro-max-lock"],
  ["15 promax", "product-iphone-15-pro-max-lock"],
  ["Iphone 15 Promax Lock", "product-iphone-15-pro-max-lock"],
  ["17 pro max qt", "product-iphone-17-pro-max-quoc-te"],
  ["iphone 17 lock", "product-iphone-17-lock"],
  ["ihpone 15", "product-iphone-15-lock"],
  ["iphone 14 giá rẻ", "product-iphone-14-lock"],
  ["ipad", "page-ipad"],
  ["ipad 9", "product-ipad-gen-9"],
  ["ipad air 5", "product-ipad-air-5"],
  ["trả góp", "page-tools-tra-gop"],
  ["bảo hành", "policy-bao-hanh-doi-tra"],
  ["địa chỉ", "page-contact"],
  ["bán máy", "page-contact"],
  ["esim", "page-fix-loi"],
  ["mất sóng", "guide-fix-loi-iphone-lock-mat-song"],
  // Nhóm viết sau khi đã chỉnh xong thuật toán
  ["ip 13 prm", "product-iphone-13-pro-max-lock"],
  ["16pro", "product-iphone-16-pro-lock"],
  ["iphone 16 e", "product-iphone-16e-lock"],
  ["iphon 14 plus", "product-iphone-14-plus-lock"],
  ["18 pro max quốc tế", "product-iphone-18-pro-max-quoc-te"],
  ["mua iphone 17 air", "product-iphone-17-air-lock"],
  ["ipad pro 12.9 m1", "product-ipad-pro-m1-12-9-inch"],
  ["ipad pro 12,9", "product-ipad-pro-2018-12-9-inch"],
  ["ipad gen9 64gb", "product-ipad-gen-9"],
  ["giá iphone 13 thường", "product-iphone-13-lock"],
  ["cách ghép sim", "guide-huong-dan-ghep-sim-iphone-lock"],
  ["số điện thoại shop", "page-contact"],
  ["chính sách bảo hành", "policy-bao-hanh-doi-tra"],
  ["vẽ trên ipad", "guide-apple-pencil-cho-ipad"],
  ["iPhone 14 Pro Max 256GB", "product-iphone-14-pro-max-lock"],
  ["iphone 11", "product-iphone-12-lock", false],
];
for (const [query, id, exact = true] of first) {
  const r = searchDocs(query, 12);
  check(
    r.items[0]?.id === id && r.exact === exact,
    `"${query}" phải ra ${id}`,
    `${r.exact ? "" : "(gần đúng) "}${r.items.slice(0, 3).map((d) => d.id).join(", ") || "không có"}`,
  );
}

const price = (doc) => priceToNumber(doc.subtitle.split(" · ").at(-1));
for (const [query, min, max] of [
  ["iphone dưới 10 triệu", 0, 10e6],
  ["ipad 5-10tr", 5e6, 10e6],
  ["iphone trên 20 triệu", 20e6, Infinity],
  ["iphone tầm 15 triệu", 12.75e6, 17.25e6],
  ["iphone từ 10 đến 15 triệu", 10e6, 15e6],
  ["dưới 5 củ", 0, 5e6],
]) {
  const { items } = searchDocs(query, 50);
  const brand = query.match(/iphone|ipad/)?.[0] ?? "";
  check(
    items.length > 0 &&
      items.every((d) => price(d) >= min && price(d) <= max && d.title.toLowerCase().includes(brand)),
    `"${query}" chỉ ra máy đúng tầm tiền`,
    items.map((d) => d.subtitle).join(" | "),
  );
}
for (const query of ["samsung", "asdfgh", "   ", "!!!"]) {
  check(searchDocs(query).items.length === 0, `"${query}" không ra gì`, searchDocs(query).items[0]?.title);
}

// Quiz: không được bỏ sót máy tốt hơn hẳn (đúng tầm tiền và đúng nhu cầu) cho mọi tổ hợp trả lời
for (const budget of BUDGET_OPTIONS)
  for (const need of ["pro", "plus", "basic"])
    for (const pref of ["lock", "quocte", "any"]) {
      const { items, note } = suggest(budget, need, pref);
      const label = `quiz ${budget.label} / ${need} / ${pref}`;
      check(items.length === 2 && items[0].product.slug !== items[1].product.slug, `${label}: đủ 2 máy khác nhau`, items.length);
      check(note || pref === "any" || items.every((i) => i.product.category === pref), `${label}: đúng loại máy`, items.map((i) => i.product.name));
    }
const pro15 = suggest(BUDGET_OPTIONS[2], "pro", "lock").items.map((i) => i.product.slug);
check(pro15.includes("iphone-15-pro-max-lock"), "quiz 15-20 triệu cần Pro có iPhone 15 Pro Max", pro15);

console.log(failed ? `${failed} mục sai` : "Đạt hết");
process.exit(failed ? 1 : 0);
