"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ds/section";
import { EmptyState, FilterChips } from "@/components/ds/filters";

// Dữ liệu sinh bởi scripts/cap-nhat-meo-tiktok.mjs — đừng sửa tay file JSON,
// thêm link vào data/meo-iphone-links.json rồi chạy lại script.

const TIKTOK_CHANNEL = "https://www.tiktok.com/@meohay.devpo";

type Category = "iphone" | "ipad" | "android" | "mua-may-cu" | "canh-giac";
type FilterValue = "all" | Category;

export interface MeoVideo {
  id: string;
  url: string;
  title: string;
  category: Category;
  cover: string;
  views: number;
  duration: number;
}

/** Số video hiện mỗi lần — trang có gần trăm video, hiện hết một lúc thì nặng trên điện thoại */
const PAGE_SIZE = 24;

const CATEGORY_LABEL: Record<Category, string> = {
  iphone: "Mẹo iPhone",
  ipad: "Mẹo iPad",
  android: "Mẹo Android",
  "mua-may-cu": "Mua máy cũ",
  "canh-giac": "Cảnh giác lừa đảo",
};

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Tất cả" },
  ...(Object.keys(CATEGORY_LABEL) as Category[]).map((value) => ({
    value,
    label: CATEGORY_LABEL[value],
  })),
];

/** 377600 → "377,6K" */
function formatViews(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(".", ",")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(".", ",").replace(",0", "")}K`;
  return String(n);
}

function formatDuration(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function MeoContent({ videos }: { videos: MeoVideo[] }) {
  const [active, setActive] = useState<FilterValue>("all");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (active === "all" ? videos : videos.filter((v) => v.category === active)),
    [active, videos],
  );
  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;

  const changeFilter = (value: FilterValue) => {
    setActive(value);
    setLimit(PAGE_SIZE);
  };

  return (
    <Section tone="plain">
      <SectionHeader
        align="center"
        as="h1"
        eyebrow="Video TikTok"
        title="Mẹo iPhone, iPad"
        description={`${videos.length} video mẹo ngắn gọn, làm theo được ngay. Bấm vào video để xem trên TikTok của DEV PỒ.`}
      />

      <div className="mb-block flex justify-center">
        <FilterChips
          label="Lọc video theo chủ đề"
          options={filters}
          active={active}
          onChange={changeFilter}
        />
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {visible.map((video, index) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-[var(--radius-media)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <div className="media-frame aspect-[3/4] w-full">
                <Image
                  src={video.cover}
                  alt={video.title}
                  fill
                  priority={index < 4}
                  sizes="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 22vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Lượt xem đặt dưới ảnh: ảnh bìa đã có chữ ở mép dưới, đè lên sẽ khó đọc */}
              <span className="mt-3 flex flex-wrap items-center gap-x-1.5 text-caption text-muted-foreground">
                {CATEGORY_LABEL[video.category]}
                <span aria-hidden="true">·</span>
                <Play className="size-3 fill-current" aria-hidden="true" />
                {formatViews(video.views)}
                <span className="sr-only"> lượt xem</span>
                <span aria-hidden="true">·</span>
                {formatDuration(video.duration)}
              </span>
              <h2 className="text-h4 mt-1 line-clamp-2 text-foreground group-hover:underline">
                {video.title}
              </h2>
            </a>
          ))}
        </div>
      ) : (
        <EmptyState title="Chưa có video trong mục này" />
      )}

      {remaining > 0 && (
        <div className="mt-block flex justify-center">
          <Button size="lg" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
            Xem thêm {Math.min(remaining, PAGE_SIZE)} video
            <span className="text-primary-foreground/70">(còn {remaining})</span>
          </Button>
        </div>
      )}

      <div className="mt-block flex justify-center">
        <Button asChild size="lg" variant="outline">
          <a href={TIKTOK_CHANNEL} target="_blank" rel="noopener noreferrer">
            Theo dõi kênh TikTok @meohay.devpo
          </a>
        </Button>
      </div>
    </Section>
  );
}
