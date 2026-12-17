import type { Metadata } from "next";

import { WithSideBanners } from "../components/side-banners";
import { MeoContent } from "./meo-content";

export const metadata: Metadata = {
  title: "Mẹo iPhone iPad - Video thủ thuật ngắn gọn, làm theo được ngay",
  description:
    "Tổng hợp video mẹo iPhone, iPad từ kênh TikTok của DEV PỒ: tiết kiệm pin, chụp ảnh đẹp hơn, học tập trên iPad, kiểm tra máy cũ và cảnh giác lừa đảo iCloud.",
  alternates: { canonical: "/meo-iphone-ipad" },
};

export default function MeoIphoneIpadPage() {
  return (
    <WithSideBanners currentPath="/meo-iphone-ipad">
      <MeoContent />
    </WithSideBanners>
  );
}
