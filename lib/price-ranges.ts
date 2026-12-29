import { priceToNumber, type Product } from "@/data/products";

export const priceRanges = [
  { value: "duoi-7", label: "Dưới 7 triệu", min: 1, max: 7_000_000 },
  { value: "7-12", label: "7 – 12 triệu", min: 7_000_000, max: 12_000_000 },
  { value: "12-18", label: "12 – 18 triệu", min: 12_000_000, max: 18_000_000 },
  { value: "tren-18", label: "Trên 18 triệu", min: 18_000_000, max: Infinity },
] as const;

/** Máy có nằm trong tầm giá không. Máy giá "Liên hệ" không thuộc tầm giá nào. */
export function inPriceRange(product: Product, range: string): boolean {
  const found = priceRanges.find((r) => r.value === range);
  if (!found) return true;
  const price = priceToNumber(product.priceFrom);
  return price >= found.min && price < found.max;
}
