import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { ToolPageLayout } from "@/components/cong-cu-mua-iphone/tool-page-layout";
import { TraGopSection } from "@/components/cong-cu-mua-iphone/tra-gop-section";

export const metadata: Metadata = {
  title: "Trả góp iPhone tại Dev Pồ — thẻ tín dụng, HD Saison, Mirae, Home Credit, TPBank, iCloud, SPayLater",
  description:
    "6 hình thức trả góp tại Dev Pồ: quẹt thẻ tín dụng (Apple Pay, online), HD Saison / Mirae, Home Credit lãi từ 0.89%, làm thẻ TPBank, iCloud/MDM cho khách nợ xấu và ví trả sau Shopee SPayLater. Tính nhanh tiền lãi, góp mỗi tháng.",
  alternates: { canonical: "/cong-cu-mua-iphone/tra-gop" },
};

export default function TraGopPage() {
  return (
    <ToolPageLayout
      sideBanners="/cong-cu-mua-iphone/tra-gop"
      eyebrow="Trả góp"
      icon={Calculator}
      title="Ước tính trả góp khi mua iPhone"
      description="Xem 6 hình thức thanh toán Dev Pồ hỗ trợ, rồi nhập số tiền và kỳ hạn để biết ngay tiền lãi và tổng tiền phải trả."
    >
      <TraGopSection />
    </ToolPageLayout>
  );
}
