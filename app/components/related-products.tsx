import { priceToNumber, products, type Product } from "@/data/products";
import { getCounterpart } from "@/lib/lock-savings";
import { ProductCard } from "./product-card";

const MAX_ITEMS = 4;

/** Bản Lock / Quốc tế cùng đời đứng đầu, sau đó là các máy cùng nhóm có giá gần nhất. */
function pickRelated(product: Product): Product[] {
  const price = priceToNumber(product.priceFrom);
  const counterpart = getCounterpart(product);
  const isIpad = product.category === "ipad";

  const nearby = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        p.slug !== counterpart?.slug &&
        (p.category === "ipad") === isIpad &&
        priceToNumber(p.priceFrom) > 0,
    )
    .sort((a, b) =>
      price > 0
        ? Math.abs(priceToNumber(a.priceFrom) - price) - Math.abs(priceToNumber(b.priceFrom) - price)
        : // Máy chưa có giá: lấy các máy đứng cạnh trong danh mục
          Math.abs(a.id - product.id) - Math.abs(b.id - product.id),
    );

  return [...(counterpart ? [counterpart] : []), ...nearby].slice(0, MAX_ITEMS);
}

export function RelatedProducts({ product }: { product: Product }) {
  const related = pickRelated(product);
  if (related.length === 0) return null;

  return (
    <section className="mt-section" aria-labelledby="related-title">
      <h2 id="related-title" className="text-h2 mb-block text-foreground">
        {getCounterpart(product) ? "Bản cùng đời và máy cùng tầm giá" : "Máy cùng tầm giá"}
      </h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
        {related.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
