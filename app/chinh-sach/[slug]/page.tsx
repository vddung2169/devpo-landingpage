import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ds/breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import { CONTACT } from "@/data/contact";
import { getPolicyBySlug, policies } from "@/data/policies";

const SITE_URL = "https://www.devpo.vn";

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const policy = getPolicyBySlug((await params).slug);
  if (!policy) return { title: "Không tìm thấy trang" };
  return {
    title: policy.title,
    description: policy.summary,
    alternates: { canonical: `/chinh-sach/${policy.slug}` },
  };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const policy = getPolicyBySlug((await params).slug);
  if (!policy) return notFound();
  const others = policies.filter((p) => p.slug !== policy.slug);

  return (
    <main className="container-prose py-section-sm">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Trang chủ", url: SITE_URL },
          { name: policy.title, url: `${SITE_URL}/chinh-sach/${policy.slug}` },
        ])}
      />
      <Breadcrumbs
        className="mb-block"
        items={[{ label: "Trang chủ", href: "/" }, { label: policy.title }]}
      />

      <h1 className="text-h1 text-balance text-foreground">{policy.title}</h1>
      <p className="text-lead mt-4 text-pretty text-muted-foreground">{policy.summary}</p>

      <div className="rich-text mt-8">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <aside className="mt-block flex flex-col gap-4 rounded-media bg-surface p-6">
        <p className="text-body text-foreground">
          Cần hỏi rõ hơn về máy của bạn? Nhắn Zalo hoặc gọi{" "}
          <a href={CONTACT.tel} className="font-semibold">{CONTACT.phone}</a>. Giờ mở cửa: {CONTACT.hours}.
        </p>
        <Button asChild className="self-start">
          <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
        </Button>
      </aside>

      <nav aria-label="Chính sách khác" className="mt-block flex flex-wrap gap-2">
        {others.map((p) => (
          <Link
            key={p.slug}
            href={`/chinh-sach/${p.slug}`}
            className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-body font-medium text-foreground transition-colors hover:bg-surface-strong"
          >
            {p.title}
          </Link>
        ))}
      </nav>
    </main>
  );
}
