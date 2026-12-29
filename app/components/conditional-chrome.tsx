"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "./footer";
import { ContactDock } from "./contact-dock";
import { FloatingContacts } from "./floating-contacts";

// Trang chủ tự có footer riêng (app/components/home/closing.tsx).
const isHome = (pathname: string) => pathname === "/";

// Các route "gọn" — ẩn ticker + footer để hạn chế scroll (công cụ nội bộ, giveaway).
const CHROMELESS_PREFIXES = ["/give-away", "/noi-bo", "/event-thang10"];

function matches(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function isChromeless(pathname: string): boolean {
  return isHome(pathname) || CHROMELESS_PREFIXES.some((p) => matches(pathname, p));
}

export function ConditionalFooter() {
  return isChromeless(usePathname()) ? null : <SiteFooter />;
}

/**
 * Một cụm liên hệ duy nhất cho mỗi cỡ màn hình:
 * dưới 1024px là thanh dưới đáy, từ 1024px là nút nổi góc phải. Ẩn ở khu nội bộ.
 */
export function ConditionalContacts() {
  const pathname = usePathname();
  if (matches(pathname, "/noi-bo")) return null;
  return (
    <>
      {/* Trang từng máy có thanh mua riêng kèm giá (product-buy-bar.tsx) */}
      {!pathname.startsWith("/products/") && <ContactDock />}
      <FloatingContacts />
    </>
  );
}
