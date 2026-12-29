import type { Metadata } from "next";

import { products } from "@/data/products";
import { BudgetPicker } from "./components/home/budget-picker";
import { BuySteps } from "./components/home/buy-steps";
import { CategoryBand } from "./components/home/category-band";
import { Closing } from "./components/home/closing";
import { CustomerProof } from "./components/home/customer-proof";
import { FaqStore } from "./components/home/faq-store";
import { HomeHero } from "./components/home/home-hero";
import { LockCompare } from "./components/home/lock-compare";
import { ProductShowcase } from "./components/home/product-showcase";
import { PromiseBand } from "./components/home/promise-band";
import { RecentProducts } from "./components/recent-products";
import { SaleGroupsBand } from "./components/sale-groups";
import { ToolLinks } from "./components/home/tool-links";
import { VideoPicks } from "./components/home/video-picks";

const recentItems = products.map(({ slug, name, image, priceFrom }) => ({ slug, name, image, priceFrom }));

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Trang chủ — sắp theo hành trình mua máy:
 * hero + so giá → cam kết → chọn theo tầm giá → 3 dòng máy → máy có sẵn → Lock hay Quốc tế →
 * cách mua → công cụ → khách hàng → video → hỏi đáp + cửa hàng → CTA.
 *
 * Header dùng chung toàn site (app/components/header.tsx). Trang chủ có footer
 * riêng; footer chung được ẩn ở "/" (xem conditional-chrome.tsx).
 * Nội dung chữ nằm trong app/components/home/home-data.ts.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <PromiseBand />
      <BudgetPicker />
      <CategoryBand />
      <RecentProducts items={recentItems} className="container-page pt-section" />
      <ProductShowcase />
      <SaleGroupsBand />
      <LockCompare />
      <BuySteps />
      <ToolLinks />
      <CustomerProof />
      <VideoPicks />
      <FaqStore />
      <Closing />
    </>
  );
}
