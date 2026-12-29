"use client";

import { useMemo } from "react";

import { Section } from "@/components/ds/section";
import { EmptyState, FilterChips, SearchField } from "@/components/ds/filters";
import {
  productCategories,
  products,
  type ProductCategory,
} from "@/data/products";
import { indexDoc, search } from "@/lib/search-engine";
import { productFields } from "@/lib/product-search";
import { useQueryFilters } from "@/lib/use-query-filters";
import { ProductCard } from "./product-card";

type Filter = ProductCategory | "all";

const DEFAULT_FILTERS = { loai: "all" as Filter, tim: "" };
const ALLOWED = { loai: productCategories.map((c) => c.value) };

const productDocs = products.map((p) => indexDoc(p, productFields(p)));

export function ProductGrid() {
  const [{ loai: activeCategory, tim: searchQuery }, setFilters] = useQueryFilters(
    DEFAULT_FILTERS,
    ALLOWED,
  );

  const { items: filteredProducts, exact } = useMemo(() => {
    // Chưa gõ gì thì giữ thứ tự danh mục, có gõ thì máy khớp nhất đứng đầu
    const { items, exact } = searchQuery.trim()
      ? search(productDocs, searchQuery)
      : { items: products, exact: true };
    return {
      exact,
      items: items.filter((p) => activeCategory === "all" || p.category === activeCategory),
    };
  }, [activeCategory, searchQuery]);

  return (
    <Section tone="plain" size="sm">
      <div className="mb-block flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterChips
          label="Lọc theo loại máy"
          options={productCategories}
          active={activeCategory}
          onChange={(loai) => setFilters({ loai })}
        />

        <SearchField
          label="Tìm kiếm sản phẩm"
          placeholder="Tìm iPhone, iPad…"
          value={searchQuery}
          onChange={(e) => setFilters({ tim: e.target.value })}
          className="md:max-w-xs"
        />
      </div>

      {!exact && filteredProducts.length > 0 && (
        <p className="mb-6 text-body text-muted-foreground">
          Chưa có máy khớp hẳn với từ khoá này. Đây là các máy gần nhất.
        </p>
      )}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Không tìm thấy sản phẩm nào"
          description="Thử lại với từ khóa hoặc danh mục khác."
        />
      )}
    </Section>
  );
}
