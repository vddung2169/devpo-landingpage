import { featuredRank, priceToNumber, products, type ProductCategory } from "@/data/products";
import { ProductCard } from "./product-card";

/** Danh sách máy của một dòng, render sẵn ở server: máy có giá trước, máy "Liên hệ" sau. */
export function ProductList({ category }: { category: ProductCategory }) {
  const list = products
    .filter((p) => p.category === category)
    .sort(
      (a, b) =>
        Number(priceToNumber(b.priceFrom) > 0) - Number(priceToNumber(a.priceFrom) > 0) ||
        featuredRank(a) - featuredRank(b),
    );

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
      {list.map((product, index) => (
        <ProductCard key={product.slug} product={product} priority={index < 4} />
      ))}
    </div>
  );
}
