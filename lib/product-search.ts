import { priceToNumber, type Product } from "@/data/products";
import { modelName } from "@/lib/lock-savings";
import type { SearchFields } from "@/lib/search-engine";

/** Trường tìm kiếm của một máy. Tên luôn kèm Lock / Quốc tế, kể cả máy có tên không ghi. */
export function productFields(p: Product): SearchFields {
  return {
    title: p.category === "ipad" ? p.name : `${modelName(p)} ${p.category === "lock" ? "Lock" : "Quốc tế"}`,
    keywords: [p.storage, p.simType, p.condition, p.battery, ...(p.storageOptions ?? [])].join(" "),
    body: [p.description, ...p.features].join(" "),
    price: priceToNumber(p.priceFrom),
  };
}
