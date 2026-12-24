import { priceToNumber, products, type Product } from "@/data/products";

/** Tên đời máy, bỏ đuôi "Lock" / "Quốc tế": "iPhone 17 Pro Max Lock" → "iPhone 17 Pro Max" */
export function modelName(product: Product): string {
  return product.name.replace(/\s+(Lock|Quốc tế)$/i, "");
}

/** Bản còn lại (Lock ↔ Quốc tế) của cùng một đời iPhone, nếu shop đang bán. */
export function getCounterpart(product: Product): Product | undefined {
  if (product.category === "ipad") return undefined;
  const other = product.category === "lock" ? "quocte" : "lock";
  return products.find((p) => p.category === other && modelName(p) === modelName(product));
}

/** Số tiền máy Lock rẻ hơn máy Quốc tế cùng đời, tính từ giá đang niêm yết. */
const gaps = products
  .filter((p) => p.category === "lock" && priceToNumber(p.priceFrom) > 0)
  .flatMap((lock) => {
    const quocte = getCounterpart(lock);
    const gap = quocte ? priceToNumber(quocte.priceFrom) - priceToNumber(lock.priceFrom) : 0;
    return gap > 0 ? [Math.round(gap / 1_000_000)] : [];
  });

/** "1 – 11 triệu": tự đổi theo bảng giá, không phải sửa tay ở từng trang. */
export const LOCK_SAVING_RANGE = gaps.length
  ? `${Math.min(...gaps)} – ${Math.max(...gaps)} triệu`
  : "";
