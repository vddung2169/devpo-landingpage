import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GuideArticle } from "../../components/guide-article";
import { newsGuides } from "@/data/guides";

// Pre-render toàn bộ bài tin tức tại build time
export function generateStaticParams() {
  return newsGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const guide = newsGuides.find((g) => g.slug === slug);
  if (guide) {
    return {
      title: guide.title,
      description: guide.excerpt,
      keywords: [...guide.tags, "Dev Pồ", "iPhone Lock", "tin tức"],
      alternates: { canonical: `/news/${guide.slug}` },
      openGraph: {
        title: `${guide.title} | Dev Pồ`,
        description: guide.excerpt,
        url: `/news/${guide.slug}`,
        type: "article",
        publishedTime: guide.publishedAt,
        modifiedTime: guide.updatedAt,
        images: [{ url: guide.imageUrl, alt: guide.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${guide.title} | Dev Pồ`,
        description: guide.excerpt,
        images: [guide.imageUrl],
      },
    };
  }

  return {
    title: "Không tìm thấy bài viết",
    description: "Bài viết bạn tìm không tồn tại hoặc đã bị gỡ.",
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const guide = newsGuides.find((g) => g.slug === slug);
  if (!guide) return notFound();

  return <GuideArticle guide={guide} />;
}
