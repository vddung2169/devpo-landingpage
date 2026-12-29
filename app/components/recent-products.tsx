"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { readRecent, rememberProduct } from "@/lib/recent-products";

export interface RecentItem {
  slug: string;
  name: string;
  image: string;
  priceFrom: string;
}

/**
 * "Máy bạn vừa xem": khách quay lại thấy ngay máy đang cân nhắc.
 * `items` truyền từ server và chỉ gồm vài trường, để không kéo cả danh mục về máy khách.
 * Lần đầu vào web chưa có gì thì không hiện.
 */
export function RecentProducts({
  items,
  currentSlug,
  className,
}: {
  items: RecentItem[];
  currentSlug?: string;
  className?: string;
}) {
  const [recent, setRecent] = useState<RecentItem[]>([]);

  useEffect(() => {
    const bySlug = new Map(items.map((item) => [item.slug, item]));
    setRecent(
      readRecent().flatMap((slug) => {
        const item = slug === currentSlug ? undefined : bySlug.get(slug);
        return item ? [item] : [];
      }),
    );
    if (currentSlug) rememberProduct(currentSlug);
  }, [items, currentSlug]);

  if (recent.length === 0) return null;

  return (
    <section aria-labelledby="recent-title" className={className}>
      <h2 id="recent-title" className="text-h2 mb-block text-foreground">Máy bạn vừa xem</h2>
      <ul className="-mx-gutter flex snap-x gap-4 overflow-x-auto px-gutter pb-2">
        {recent.map((item) => (
          <li key={item.slug} className="w-36 shrink-0 snap-start scroll-ml-gutter sm:w-44">
            <Link href={`/products/${item.slug}`} className="flex flex-col gap-2 rounded-media">
              <span className="media-frame block aspect-square w-full">
                <Image src={item.image} alt="" fill sizes="176px" className="product-photo object-contain" />
              </span>
              <span className="font-semibold text-foreground">{item.name}</span>
              <span className="text-base font-bold text-price">{item.priceFrom}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
