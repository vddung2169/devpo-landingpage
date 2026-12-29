import type { Metadata } from "next";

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
      <header className="container-page pb-5 pt-8 lg:pt-12">
        <h1 className="text-h1 text-foreground">Tất cả sản phẩm</h1>
        <p className="mt-2 text-pretty text-muted-foreground">
          iPhone Lock, iPhone Quốc tế và iPad đang bán tại Dev Pồ.
        </p>
      </header>

      <ProductGrid />
    </>
  );
}
