import { priceToNumber, products, type Product, type ProductCategory } from "@/data/products";

// Logic của quiz tư vấn chọn máy (giao diện: app/components/product-quiz.tsx).

export type BudgetKey = "under10" | "10to15" | "15to20" | "over20";
export type NeedKey = "pro" | "plus" | "basic";
export type CategoryPref = ProductCategory | "any";

export const BUDGET_OPTIONS: { key: BudgetKey; label: string; min: number; max: number }[] = [
  { key: "under10", label: "Dưới 10 triệu", min: 0, max: 10_000_000 },
  { key: "10to15", label: "10 - 15 triệu", min: 10_000_000, max: 15_000_000 },
  { key: "15to20", label: "15 - 20 triệu", min: 15_000_000, max: 20_000_000 },
  { key: "over20", label: "Trên 20 triệu", min: 20_000_000, max: Infinity },
];

export type Budget = (typeof BUDGET_OPTIONS)[number];

export interface Suggestion {
  product: Product;
  reason: string;
}

const isPro = (p: Product) => /Pro/i.test(p.name);
const isBig = (p: Product) => /(Plus|Pro Max)/i.test(p.name);

function matchesNeed(p: Product, need: NeedKey): boolean {
  if (need === "pro") return isPro(p);
  if (need === "plus") return isBig(p);
  return !isPro(p) && !isBig(p);
}

function inBudget(p: Product, budget: Budget): boolean {
  const price = priceToNumber(p.priceFrom);
  return price >= budget.min && price <= budget.max;
}

/** Số tiền lệch khỏi khoảng ngân sách, 0 nếu nằm trong khoảng. */
function budgetGap(p: Product, budget: Budget): number {
  const price = priceToNumber(p.priceFrom);
  if (price < budget.min) return budget.min - price;
  if (price > budget.max) return price - budget.max;
  return 0;
}

/** Lệch nhu cầu bị trừ ngang với lệch giá 10%. */
const NEED_PENALTY = 0.1;

/**
 * Độ lệch của một máy so với điều khách chọn, 0 là khớp hết. Tính chung giá và nhu cầu
 * để máy đúng nhu cầu chỉ lệch vài nghìn đồng không bị loại: tầm 15 – 20 triệu, cần dòng
 * Pro thì iPhone 15 Pro Max 14.990.000đ vẫn đứng trước iPhone 17 thường.
 */
function mismatch(p: Product, budget: Budget, need: NeedKey): number {
  const edge = priceToNumber(p.priceFrom) < budget.min ? budget.min : budget.max;
  const gap = budgetGap(p, budget);
  return (gap > 0 ? gap / edge : 0) + (matchesNeed(p, need) ? 0 : NEED_PENALTY);
}

function reasonFor(p: Product, budget: Budget, need: NeedKey): string {
  const price = priceToNumber(p.priceFrom);
  const money = inBudget(p, budget)
    ? "Đúng tầm tiền"
    : price < budget.min
      ? "Rẻ hơn tầm tiền bạn chọn"
      : "Cao hơn tầm tiền bạn chọn";
  if (!matchesNeed(p, need)) return money;
  const fit = {
    pro: "dòng Pro, camera và chip mạnh",
    plus: "màn hình lớn, pin lâu",
    basic: "máy gọn, đủ dùng hằng ngày",
  }[need];
  return `${money}, ${fit}`;
}

export function suggest(budget: Budget, need: NeedKey, pref: CategoryPref) {
  const pick = (category: CategoryPref, count: number): Suggestion[] =>
    products
      .filter(
        (p) =>
          p.category !== "ipad" &&
          priceToNumber(p.priceFrom) > 0 &&
          (category === "any" || p.category === category),
      )
      .sort(
        (a, b) =>
          mismatch(a, budget, need) - mismatch(b, budget, need) ||
          // Cùng điều kiện: "tiết kiệm nhất" lấy máy rẻ hơn, còn lại lấy máy đời cao hơn
          (need === "basic" ? 1 : -1) * (priceToNumber(a.priceFrom) - priceToNumber(b.priceFrom)),
      )
      .slice(0, count)
      .map((product) => ({ product, reason: reasonFor(product, budget, need) }));

  const items = pick(pref, 2);
  if (pref !== "quocte" || items.some(({ product }) => inBudget(product, budget))) {
    return { items, note: "" };
  }

  // Khách muốn máy Quốc tế nhưng không có máy trong tầm tiền: nói rõ, đưa thêm máy Lock
  return {
    items: [...items.slice(0, 1), ...pick("lock", 1)],
    note: `Dev Pồ chưa có iPhone Quốc tế trong tầm ${budget.label.toLowerCase()}. Dưới đây là máy Quốc tế gần nhất, và một máy Lock vừa tầm tiền để bạn so.`,
  };
}
