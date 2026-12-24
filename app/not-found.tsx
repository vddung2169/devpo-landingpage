import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ds/section";
import { CONTACT } from "@/data/contact";
import { OpenSearchButton } from "./components/open-search-button";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
  description: "Trang bạn tìm không tồn tại hoặc đã được chuyển đi.",
};

const LINKS = [
  { href: "/iphonelock", label: "iPhone Lock" },
  { href: "/iphone-quoc-te", label: "iPhone Quốc tế" },
  { href: "/ipad", label: "iPad" },
  { href: "/fix-loi", label: "Fix lỗi iPhone Lock" },
  { href: "/guides", label: "Cẩm nang" },
];

export default function NotFound() {
  return (
    <Section tone="plain" containerClassName="max-w-2xl text-center">
      <p className="font-mono text-body font-semibold text-muted-foreground">404</p>
      <h1 className="text-h1 mt-3 text-balance text-foreground">Không tìm thấy trang này</h1>
      <p className="text-lead mt-4 text-pretty text-muted-foreground">
        Địa chỉ có thể gõ sai, hoặc máy đã bán hết. Bạn tìm lại tên máy, hoặc nhắn Dev Pồ để được
        gửi đúng link.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <OpenSearchButton>Tìm máy</OpenSearchButton>
        <Button asChild size="lg" variant="outline">
          <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
        </Button>
      </div>
      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full bg-surface px-4 text-body font-medium text-foreground transition-colors hover:bg-surface-strong"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
