import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ToolPageLayout } from "@/components/cong-cu-mua-iphone/tool-page-layout";
import { MdmBypass } from "@/app/components/mdm-bypass";

export const metadata: Metadata = {
  title: "Bypass MDM iPhone, iPad: hướng dẫn từng bước",
  description:
    "Hướng dẫn bằng hình ảnh cách qua màn hình Remote Management (khoá quản lý từ xa) trên iPhone, iPad. Kỹ thuật Dev Pồ hỗ trợ qua Zalo.",
  alternates: { canonical: "/cong-cu-mua-iphone/bypass-mdm" },
};

export default function BypassMdmPage() {
  return (
    <ToolPageLayout
      sideBanners="/cong-cu-mua-iphone/bypass-mdm"
      popup={false}
      eyebrow="Bypass MDM"
      icon={ShieldCheck}
      title="Bỏ qua khoá quản lý MDM"
      description="Làm theo hướng dẫn bằng hình ảnh để qua màn hình Remote Management, hoặc nhắn Zalo để kỹ thuật hỗ trợ."
    >
      <MdmBypass />
    </ToolPageLayout>
  );
}
