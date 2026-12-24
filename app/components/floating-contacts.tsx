"use client";

import Image from "next/image";

import { CONTACT } from "@/data/contact";
import { cn } from "@/lib/utils";

// Nút chat nổi cho máy tính; điện thoại và tablet dùng ContactDock.
// 1024–1439px lề hẹp nên chỉ giữ Zalo, từ 1440px hiện đủ cả ba nút.
const CONTACTS = [
  {
    href: CONTACT.messenger,
    src: "/mess.jpg",
    alt: "Liên hệ Dev Pồ qua Messenger",
    label: "Nhắn tin cho Dev Pồ qua Messenger",
    wideOnly: true,
  },
  {
    href: CONTACT.zalo,
    src: "/zalo.jpg",
    alt: "Chat Zalo Dev Pồ",
    label: "Nhắn tin cho Dev Pồ qua Zalo",
    wideOnly: false,
  },
  {
    href: CONTACT.tiktok,
    src: "/tiktok.svg",
    alt: "TikTok Dev Pồ iPhone Lock",
    label: "Theo dõi Dev Pồ trên TikTok",
    wideOnly: true,
  },
];

export function FloatingContacts() {
  return (
    <div className="floating-contacts fixed right-4 z-40 hidden flex-col gap-3 lg:flex min-[1440px]:right-6">
      {CONTACTS.map((c) => (
        <a
          key={c.href}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group relative size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background shadow-e2 transition-transform hover:scale-110",
            c.wideOnly ? "hidden min-[1440px]:flex" : "flex",
          )}
          aria-label={c.label}
        >
          {/* inset-0 + object-contain: ảnh luôn vừa khít nút, kể cả khi nút thu nhỏ
              lúc xoay ngang. Trước đây ảnh absolute không có kích thước nên hiển
              thị theo kích thước gốc của file. */}
          <Image
            src={c.src}
            alt={c.alt}
            fill
            sizes="48px"
            loading="lazy"
            className="rounded-full object-contain p-1"
          />
        </a>
      ))}
    </div>
  );
}
