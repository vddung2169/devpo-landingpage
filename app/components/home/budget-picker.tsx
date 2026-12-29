import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { products } from "@/data/products";
import { inPriceRange, priceRanges } from "@/lib/price-ranges";

/** Chọn máy theo tầm tiền: mỗi ô mở bảng giá đã lọc sẵn. */
export function BudgetPicker() {
  return (
    <section aria-labelledby="tam-gia-title" className="container-page pt-section">
      <h2 id="tam-gia-title" className="text-h2 mb-5 text-foreground">Bạn định mua tầm bao nhiêu?</h2>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {priceRanges.map((range) => (
          <li key={range.value}>
            <Link
              href={`/products?gia=${range.value}`}
              className="group flex min-h-20 items-center justify-between gap-2 rounded-card border border-border p-4 transition-colors hover:border-foreground active:bg-surface lg:p-5"
            >
              <span>
                <span className="block font-semibold text-foreground">{range.label}</span>
                <span className="text-caption text-muted-foreground">
                  {products.filter((p) => inPriceRange(p, range.value)).length} mẫu
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
