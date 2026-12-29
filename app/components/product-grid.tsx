"use client";

import { useMemo } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState, SearchField } from "@/components/ds/filters";
import {
  priceToNumber,
  productCategories,
  products,
  type ProductCategory,
} from "@/data/products";
import { inPriceRange, priceRanges } from "@/lib/price-ranges";
import { indexDoc, search } from "@/lib/search-engine";
import { productFields } from "@/lib/product-search";
import { useQueryFilters } from "@/lib/use-query-filters";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

const SORTS = [
  { value: "mac-dinh", label: "Nổi bật" },
  { value: "gia-tang", label: "Giá thấp đến cao" },
  { value: "gia-giam", label: "Giá cao đến thấp" },
];
const PRICE_OPTIONS = [{ value: "all", label: "Mọi tầm giá" }, ...priceRanges];

const DEFAULT_FILTERS = { loai: "all" as ProductCategory | "all", gia: "all", xep: "mac-dinh", tim: "" };
const ALLOWED = {
  loai: productCategories.map((c) => c.value),
  gia: priceRanges.map((r) => r.value),
  xep: SORTS.map((s) => s.value),
};

const productDocs = products.map((p) => indexDoc(p, productFields(p)));

interface SelectPillProps {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  active: boolean;
}

/** Ô chọn của chính hệ điều hành: trên điện thoại mở ra bảng chọn quen tay của máy. */
function SelectPill({ label, value, options, onChange, active }: SelectPillProps) {
  return (
    <span className="relative min-w-0 flex-1 md:flex-none">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-11 w-full cursor-pointer appearance-none truncate rounded-full border bg-background pl-4 pr-9 text-body font-medium text-foreground",
          active ? "border-foreground" : "border-border-strong",
        )}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    </span>
  );
}

/** Bảng giá: lọc theo loại máy, tầm giá, sắp xếp và tìm kiếm. Bộ lọc nằm trên địa chỉ trang. */
export function ProductGrid() {
  const [{ loai, gia, xep, tim }, setFilters] = useQueryFilters(DEFAULT_FILTERS, ALLOWED);

  const { items, exact } = useMemo(() => {
    // Chưa gõ gì thì giữ thứ tự danh mục, có gõ thì máy khớp nhất đứng đầu
    const found = tim.trim() ? search(productDocs, tim) : { items: products, exact: true };
    const items = found.items.filter((p) => (loai === "all" || p.category === loai) && inPriceRange(p, gia));
    if (xep !== "mac-dinh") {
      const dir = xep === "gia-tang" ? 1 : -1;
      items.sort((a, b) => {
        const pa = priceToNumber(a.priceFrom);
        const pb = priceToNumber(b.priceFrom);
        // Máy giá "Liên hệ" luôn đứng cuối
        if (!pa || !pb) return Number(!pa) - Number(!pb);
        return (pa - pb) * dir;
      });
    }
    return { items, exact: found.exact };
  }, [loai, gia, xep, tim]);

  const filtered = loai !== "all" || gia !== "all" || tim.trim() !== "";
  const reset = () => setFilters({ loai: "all", gia: "all", tim: "" });

  return (
    <div className="container-page pb-section">
      <SearchField
        label="Tìm kiếm sản phẩm"
        placeholder="Tìm iPhone, iPad…"
        value={tim}
        onChange={(e) => setFilters({ tim: e.target.value })}
        className="md:max-w-md"
      />

      {/* Dính dưới header để đổi bộ lọc không phải cuộn ngược lên đầu trang */}
      <div className="sticky top-16 z-30 -mx-gutter mt-3 flex flex-col gap-2 border-b border-border bg-background px-gutter py-3 sm:-mx-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:top-18">
        <div role="group" aria-label="Lọc theo loại máy" className="grid grid-cols-[auto_auto_auto_auto] rounded-full bg-surface p-1 md:inline-grid">
          {productCategories.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={loai === c.value}
              onClick={() => setFilters({ loai: c.value })}
              className={cn(
                "min-h-10 whitespace-nowrap rounded-full px-3 text-[0.875rem] font-semibold transition-colors sm:px-4",
                loai === c.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {/* Màn hẹp bỏ chữ "iPhone" để cả 4 nút nằm gọn một hàng */}
              {c.label.startsWith("iPhone ") ? (
                <><span className="sr-only lg:not-sr-only">iPhone </span>{c.label.slice(7)}</>
              ) : c.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <SelectPill label="Tầm giá" value={gia} options={PRICE_OPTIONS} active={gia !== "all"} onChange={(v) => setFilters({ gia: v })} />
          <SelectPill label="Sắp xếp" value={xep} options={SORTS} active={xep !== "mac-dinh"} onChange={(v) => setFilters({ xep: v })} />
        </div>
      </div>

      <div className="flex min-h-14 items-center justify-between gap-4 text-caption text-muted-foreground">
        <p role="status">
          {exact ? `${items.length} mẫu máy` : "Chưa có máy khớp hẳn với từ khoá này. Đây là các máy gần nhất."}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="min-h-11 shrink-0 font-semibold text-foreground underline underline-offset-4">
            Xoá bộ lọc
          </button>
        )}
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product, index) => (
            <ProductCard key={product.slug} product={product} priority={index < 4} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Không có máy nào khớp"
          description="Thử tầm giá khác hoặc xoá bộ lọc để xem tất cả."
          action={<Button onClick={reset}>Xoá bộ lọc</Button>}
        />
      )}
    </div>
  );
}
