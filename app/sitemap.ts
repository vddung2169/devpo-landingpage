import type { MetadataRoute } from "next";
import { policies } from "@/data/policies";
import { products } from "@/data/products";
import { handbookGuides, newsGuides } from "@/data/guides";

// Trùng với metadataBase trong app/layout.tsx (canonical = www)
const BASE_URL = "https://www.devpo.vn";

export default function sitemap(): MetadataRoute.Sitemap {
  // Các trang tĩnh. Không khai lastModified vì web chưa lưu ngày sửa thật của các
  // trang này; báo "vừa cập nhật" mỗi lần deploy làm Google bỏ qua ngày trong sitemap.
  const staticPages: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "", priority: 1, changeFrequency: "daily" },
    { path: "/products", priority: 0.9, changeFrequency: "daily" },
    { path: "/iphonelock", priority: 0.9, changeFrequency: "daily" },
    { path: "/iphone-quoc-te", priority: 0.9, changeFrequency: "daily" },
    { path: "/ipad", priority: 0.9, changeFrequency: "daily" },
    { path: "/cong-cu-mua-iphone", priority: 0.7, changeFrequency: "weekly" },
    { path: "/cong-cu-mua-iphone/tra-gop", priority: 0.7, changeFrequency: "weekly" },
    { path: "/cong-cu-mua-iphone/bypass-mdm", priority: 0.7, changeFrequency: "weekly" },
    { path: "/cong-cu-mua-iphone/tu-van-may", priority: 0.7, changeFrequency: "weekly" },
    { path: "/guides", priority: 0.7, changeFrequency: "weekly" },
    { path: "/meo-iphone-ipad", priority: 0.7, changeFrequency: "weekly" },
    { path: "/imsi-codes", priority: 0.7, changeFrequency: "monthly" },
    { path: "/fix-loi", priority: 0.8, changeFrequency: "monthly" },
    { path: "/news", priority: 0.6, changeFrequency: "weekly" },
    ...policies.map((p) => ({
      path: `/chinh-sach/${p.slug}`,
      priority: 0.4,
      changeFrequency: "monthly" as const,
    })),
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPages.map(
    ({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}${path}`,
      changeFrequency,
      priority,
    }),
  );

  // Trang chi tiết từng sản phẩm
  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${BASE_URL}/products/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Trang chi tiết từng bài cẩm nang / blog
  const guideRoutes: MetadataRoute.Sitemap = handbookGuides.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Trang chi tiết từng bài tin tức dạng dài (đã tách khỏi cẩm nang)
  const newsGuideRoutes: MetadataRoute.Sitemap = newsGuides.map((guide) => ({
    url: `${BASE_URL}/news/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...guideRoutes,
    ...newsGuideRoutes,
  ];
}
