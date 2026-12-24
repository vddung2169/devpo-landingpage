import type { Metadata } from "next";

import { Section } from "@/components/ds/section";
import { ProductGrid } from "../components/product-grid";

// Khai báo SEO riêng cho trang Sản phẩm
export const metadata: Metadata = {
  title: "Bảng giá iPhone Lock, iPhone Quốc tế và iPad",
  description:
    "Bảng giá iPhone Lock, iPhone Quốc tế và iPad tại Dev Pồ, Tân Bình, TP.HCM. Lọc theo loại máy, xem dung lượng, tình trạng pin và giá từng máy.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <Section tone="surface" size="sm" containerClassName="max-w-3xl text-center">
        <h1 className="text-h1 text-balance text-foreground">
          Tất cả sản phẩm
        </h1>
        <p className="text-lead mt-3 text-pretty text-muted-foreground">
          iPhone Lock, iPhone Quốc tế và iPad đang bán tại Dev Pồ.
        </p>
      </Section>

      <ProductGrid />
    </>
  );
}
