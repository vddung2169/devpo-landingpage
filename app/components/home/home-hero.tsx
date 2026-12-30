import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getProductBySlug, priceToNumber } from "@/data/products";
import { COMPARE_MODELS, CONTACT } from "./home-data";
import { PriceReceipt, type ReceiptModel } from "./price-receipt";

/** Ghép giá Quốc tế với giá Lock cùng đời, đều lấy từ data/products.ts */
function buildReceiptModels(): ReceiptModel[] {
  return COMPARE_MODELS.flatMap((model) => {
    const product = getProductBySlug(model.slug);
    const international = getProductBySlug(model.internationalSlug);
    if (!product || !international) return [];
    const lockPrice = priceToNumber(product.priceFrom);
    const internationalPrice = priceToNumber(international.priceFrom);
    // Bỏ qua đời máy thiếu giá hoặc Lock không rẻ hơn, tránh hiện "giữ lại" âm
    if (!lockPrice || internationalPrice <= lockPrice) return [];
    return [
      {
        slug: model.slug,
        label: model.label,
        image: product.image,
        lockPrice,
        internationalPrice,
        spec: `${product.storage} · ${product.battery} · ${product.condition}`,
      },
    ];
  });
}

/** Hero: giới thiệu đủ 3 dòng máy + phiếu so giá Lock / Quốc tế (chuyển động chính của trang). */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-hidden bg-surface py-[clamp(1.75rem,0.75rem+4vw,5.5rem)]"
    >
      <div className="container-page grid grid-cols-[minmax(0,1fr)] items-center gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Link
            href="/tet-2027"
            className="mb-4 inline-flex min-h-9 items-center gap-2 rounded-full border border-sale/25 bg-sale-soft px-3.5 py-1.5 text-caption font-semibold text-sale-ink transition-colors hover:border-sale/45"
          >
            <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Đón Tết Đinh Mùi 2027 · Mở bao lì xì và xem thiệp Xuân</span>
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <p className="inline-flex items-center gap-2 text-caption font-medium text-muted-foreground">
            <span
              className="size-2 rounded-full bg-success ring-4 ring-success/20"
              aria-hidden="true"
            />
            iPhone Lock · Quốc tế · iPad tại Tân Bình, TP.HCM
          </p>
          <h1
            id="hero-title"
            className="mt-4 text-[clamp(2.25rem,1.5rem+3vw,4.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-balance text-foreground"
          >
            iPhone Lock, Quốc tế và iPad.
          </h1>
          <p className="text-lead mt-4 max-w-xl lg:mt-6 text-pretty text-muted-foreground">
            Máy nào cũng được kiểm tra cùng bạn trước khi nhận. Máy Lock fix lỗi
            sim sóng trọn đời.
          </p>
          <div className="mt-6 grid min-[360px]:grid-cols-2 gap-2 sm:flex sm:gap-3 lg:mt-8">
            <Button asChild size="xl" className="px-3 text-base sm:px-8">
              <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">
                Nhắn Zalo báo giá
              </a>
            </Button>
            <Button
              asChild
              size="xl"
              variant="outline"
              className="px-3 text-base has-[>svg]:px-3 sm:has-[>svg]:px-7"
            >
              <a href="#may">
                Xem máy
                <ArrowDown className="size-5" aria-hidden="true" />
              </a>
            </Button>
          </div>
          <p className="mt-5 text-caption text-muted-foreground">
            {/* Bản ngắn cho điện thoại để nằm gọn một hàng */}
            <span className="sm:hidden">Mở {CONTACT.hours.split(",")[0]} · Ship toàn quốc · Góp 0% qua thẻ</span>
            <span className="max-sm:hidden">Mở cửa {CONTACT.hours} · Ship toàn quốc · Trả góp 0% qua thẻ tín dụng</span>
          </p>
        </div>

        <PriceReceipt models={buildReceiptModels()} />
      </div>
    </section>
  );
}
