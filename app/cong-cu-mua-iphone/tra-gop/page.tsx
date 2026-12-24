import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { ToolPageLayout } from "@/components/cong-cu-mua-iphone/tool-page-layout";
import { TraGopSection } from "@/components/cong-cu-mua-iphone/tra-gop-section";

export const metadata: Metadata = {
  title: "Tính trả góp iPhone: thẻ tín dụng 0%, HD Saison",
  description:
    "Tính góp mỗi tháng, tiền lãi và tổng tiền khi mua iPhone: thẻ tín dụng 0% lãi, HD Saison, Mirae, Home Credit, TPBank và SPayLater.",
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
