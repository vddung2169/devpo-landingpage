import type { Metadata } from "next";

import { WithSideBanners } from "../components/side-banners";
import allVideos from "@/data/meo-iphone-videos.json";
import { MeoContent, type MeoVideo } from "./meo-content";

export const metadata: Metadata = {
  title: "Mẹo iPhone iPad - Video thủ thuật ngắn gọn, làm theo được ngay",
  description:
    "Tổng hợp video mẹo iPhone, iPad từ kênh TikTok của DEV PỒ: tiết kiệm pin, chụp ảnh đẹp hơn, học tập trên iPad, kiểm tra máy cũ và cảnh giác lừa đảo iCloud.",
  alternates: { canonical: "/meo-iphone-ipad" },
};

// Chỉ gửi xuống trình duyệt những trường thẻ video cần (bỏ mô tả dài, ngày đăng)
const videos: MeoVideo[] = allVideos.map(({ id, url, title, category, cover, views, duration }) => ({
  id,
  url,
  title,
  category: category as MeoVideo["category"],
  cover,
  views,
  duration,
}));

export default function MeoIphoneIpadPage() {
  return (
    <WithSideBanners currentPath="/meo-iphone-ipad">
      <MeoContent videos={videos} />
    </WithSideBanners>
  );
}
