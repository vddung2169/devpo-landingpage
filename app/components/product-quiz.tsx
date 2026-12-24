"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductCard } from "./product-card";
import { CONTACT } from "@/data/contact";
import { priceToNumber, products, type Product, type ProductCategory } from "@/data/products";
import { LOCK_SAVING_RANGE } from "@/lib/lock-savings";

// ============================================================================
// Quiz 3 câu: ngân sách -> nhu cầu sử dụng -> loại máy ưu tiên
// -> chỉ xét đúng loại máy khách chọn và máy có giá, ưu tiên trong ngân sách.
// Không có máy trong ngân sách thì nói rõ, gợi ý máy gần nhất và máy Lock vừa tiền.
// ============================================================================

type BudgetKey = "under10" | "10to15" | "15to20" | "over20";
type NeedKey = "pro" | "plus" | "basic";
type CategoryPref = ProductCategory | "any";

const BUDGET_OPTIONS: { key: BudgetKey; label: string; min: number; max: number }[] = [
  { key: "under10", label: "Dưới 10 triệu", min: 0, max: 10_000_000 },
  { key: "10to15", label: "10 - 15 triệu", min: 10_000_000, max: 15_000_000 },
  { key: "15to20", label: "15 - 20 triệu", min: 15_000_000, max: 20_000_000 },
  { key: "over20", label: "Trên 20 triệu", min: 20_000_000, max: Infinity },
];

const NEED_OPTIONS: { key: NeedKey; label: string; desc: string }[] = [
  {
    key: "pro",
    label: "Chụp ảnh đẹp & hiệu năng mạnh",
    desc: "Ưu tiên dòng Pro: camera tốt, chip mạnh, chơi game/làm việc nặng mượt.",
  },
  {
    key: "plus",
    label: "Pin trâu, màn hình lớn",
    desc: "Ưu tiên dòng Plus / Pro Max: pin dùng cả ngày, màn hình rộng rãi.",
  },
  {
    key: "basic",
    label: "Cơ bản, tiết kiệm nhất",
    desc: "Nghe gọi, nhắn tin, lướt mạng — ưu tiên giá tốt nhất trong tầm tiền.",
  },
];

const CATEGORY_OPTIONS: { key: CategoryPref; label: string; desc: string }[] = [
  {
    key: "lock",
    label: "iPhone Lock: giá tốt hơn",
    desc: `Rẻ hơn Quốc tế ${LOCK_SAVING_RANGE} tuỳ đời, shop xử lý sim sẵn.`,
  },
  {
    key: "quocte",
    label: "iPhone Quốc tế: lắp sim là dùng",
    desc: "Không cần xử lý sim, cập nhật iOS thoải mái.",
  },
  {
    key: "any",
    label: "Chưa chắc, gợi ý giúp tôi",
    desc: "Để Dev Pồ đề xuất loại phù hợp nhất với ngân sách của bạn.",
  },
];

type Budget = (typeof BUDGET_OPTIONS)[number];

interface Suggestion {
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

function suggest(budget: Budget, need: NeedKey, pref: CategoryPref) {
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
          Number(inBudget(b, budget)) - Number(inBudget(a, budget)) ||
          // Trong ngân sách thì xét nhu cầu trước; ngoài ngân sách thì xét giá trước
          (inBudget(a, budget)
            ? Number(matchesNeed(b, need)) - Number(matchesNeed(a, need))
            : budgetGap(a, budget) - budgetGap(b, budget)) ||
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

export function ProductQuiz() {
  const [step, setStep] = useState(0); // 0 = intro, 1-3 = câu hỏi, 4 = kết quả
  const [budgetKey, setBudgetKey] = useState<BudgetKey | null>(null);
  const [needKey, setNeedKey] = useState<NeedKey | null>(null);
  const [categoryPref, setCategoryPref] = useState<CategoryPref | null>(null);

  const { items, note } = useMemo(() => {
    const budget = BUDGET_OPTIONS.find((b) => b.key === budgetKey);
    if (!budget || !needKey || !categoryPref) return { items: [], note: "" };
    return suggest(budget, needKey, categoryPref);
  }, [budgetKey, needKey, categoryPref]);

  function reset() {
    setStep(0);
    setBudgetKey(null);
    setNeedKey(null);
    setCategoryPref(null);
  }

  return (
    <Card className="rounded-2xl border border-border p-6 shadow-sm sm:p-8">
      {step === 0 && (
        <div className="mx-auto flex max-w-md flex-col items-center gap-6 py-6 text-center animate-in fade-in zoom-in-95 duration-500">
          <div className="flex items-center justify-center rounded-2xl bg-primary/10 p-6">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="text-h2 text-foreground">Trả lời 3 câu để tìm máy hợp bạn</h3>
            <p className="text-muted-foreground">
              Dev Pồ sẽ gợi ý ngay 2 mẫu máy phù hợp nhất với ngân sách và nhu cầu của bạn.
            </p>
          </div>
          <Button size="lg" className="min-w-[200px]" onClick={() => setStep(1)}>
            Bắt đầu
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="mx-auto flex max-w-2xl flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
              Câu hỏi 1/3
            </Badge>
            <h3 className="text-h2 text-foreground">Ngân sách của bạn khoảng bao nhiêu?</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {BUDGET_OPTIONS.map((opt) => (
              <Button
                key={opt.key}
                variant="outline"
                className="h-auto w-full justify-start p-4 text-left text-base font-normal hover:border-primary/50 hover:bg-primary/5"
                onClick={() => {
                  setBudgetKey(opt.key);
                  setStep(2);
                }}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mx-auto flex max-w-2xl flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
              Câu hỏi 2/3
            </Badge>
            <h3 className="text-h2 text-foreground">Bạn ưu tiên điều gì nhất?</h3>
          </div>
          <div className="grid gap-3">
            {NEED_OPTIONS.map((opt) => (
              <Button
                key={opt.key}
                variant="outline"
                className="h-auto w-full flex-col items-start gap-1 whitespace-normal p-4 text-left hover:border-primary/50 hover:bg-primary/5"
                onClick={() => {
                  setNeedKey(opt.key);
                  setStep(3);
                }}
              >
                <span className="text-base font-semibold">{opt.label}</span>
                <span className="text-sm font-normal text-muted-foreground">{opt.desc}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mx-auto flex max-w-2xl flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
              Câu hỏi 3/3
            </Badge>
            <h3 className="text-h2 text-foreground">Bạn muốn loại máy nào?</h3>
          </div>
          <div className="grid gap-3">
            {CATEGORY_OPTIONS.map((opt) => (
              <Button
                key={opt.key}
                variant="outline"
                className="h-auto w-full flex-col items-start gap-1 whitespace-normal p-4 text-left hover:border-primary/50 hover:bg-primary/5"
                onClick={() => {
                  setCategoryPref(opt.key);
                  setStep(4);
                }}
              >
                <span className="text-base font-semibold">{opt.label}</span>
                <span className="text-sm font-normal text-muted-foreground">{opt.desc}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500">
          <div className="flex flex-col items-center gap-2 text-center">
            <Badge variant="success">
              Gợi ý dành cho bạn
            </Badge>
            <h3 className="text-h2 text-foreground">2 mẫu máy hợp với bạn nhất</h3>
          </div>

          {note && (
            <p className="mx-auto max-w-xl rounded-xl bg-surface p-4 text-center text-body text-foreground">
              {note}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            {items.map(({ product, reason }) => (
              <div key={product.slug} className="flex flex-col gap-3">
                <p className="text-body font-medium text-foreground">{reason}</p>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <Button asChild size="lg" className="mx-auto">
            <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">
              Nhắn Zalo hỏi máy này
            </a>
          </Button>

          <Button variant="ghost" className="mx-auto" onClick={reset}>
            <RotateCcw className="mr-2 h-4 w-4" /> Làm lại quiz
          </Button>
        </div>
      )}
    </Card>
  );
}
