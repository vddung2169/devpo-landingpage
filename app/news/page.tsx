import type { Metadata } from "next";

import { Section, SectionHeader } from "@/components/ds/section";
import { ArticleCard } from "@/components/ds/article-card";
import { newsGuides } from "@/data/guides";

// Khai báo SEO riêng cho trang Tin tức
export const metadata: Metadata = {
  title: "Tin tức iPhone Lock: sim ghép, giá máy, kinh nghiệm mua",
  description:
    "Tin tức và kinh nghiệm iPhone Lock từ Dev Pồ: iPhone Lock là gì, cách kiểm tra máy, cách chọn nơi mua uy tín tại TP.HCM.",
  alternates: { canonical: "/news" },
};

// Dữ liệu card cho lưới tin, sắp xếp theo ngày mới nhất.
interface NewsCard {
  key: string;
  href: string;
  title: string;
  excerpt: string;
  image: string;
  /** Ngày hiển thị dạng dd/mm/yyyy */
  dateLabel: string;
  /** Dùng để sắp xếp mới → cũ */
  sortDate: Date;
  /** Ngày dạng ISO cho thẻ <time dateTime> — không hiển thị, chỉ phục vụ SEO */
  dateTime: string;
  readingTime?: number;
}

// "2026-07-03" -> 03/07/2026
function formatIsoDate(iso: string): string {
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

const newsItems: NewsCard[] = [
  ...newsGuides.map((guide) => ({
    key: `guide-${guide.slug}`,
    href: `/news/${guide.slug}`,
    title: guide.title,
    excerpt: guide.excerpt,
    image: guide.imageUrl,
    dateLabel: formatIsoDate(guide.publishedAt),
    sortDate: new Date(guide.publishedAt),
    dateTime: guide.publishedAt,
    readingTime: guide.readingTime,
  })),
].sort((a, b) => b.sortDate.getTime() - a.sortDate.getTime());

export default function NewsPage() {
  return (
    <Section tone="plain">
      <SectionHeader
        align="center"
        as="h1"
        eyebrow="Blog"
        title="Tin tức iPhone Lock"
        description="Kiến thức cần biết trước khi mua iPhone Lock và kinh nghiệm chọn nơi bán uy tín."
      />

      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {newsItems.map((item, index) => (
          <ArticleCard
            key={item.key}
            href={item.href}
            title={item.title}
            excerpt={item.excerpt}
            image={item.image}
            category="Tin tức"
            dateLabel={item.dateLabel}
            dateTime={item.dateTime}
            readingTime={item.readingTime}
            priority={index < 3}
          />
        ))}
      </div>
    </Section>
  );
}
