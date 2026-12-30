"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { SiteFooter } from "./footer";
import { ContactDock } from "./contact-dock";
import { FloatingContacts } from "./floating-contacts";

// Trang chủ tự có footer riêng (app/components/home/closing.tsx).
const isHome = (pathname: string) => pathname === "/";

// Các route "gọn" — ẩn ticker + footer để hạn chế scroll (công cụ nội bộ, giveaway, trang Tết).
const CHROMELESS_PREFIXES = ["/give-away", "/noi-bo", "/event-thang10", "/tet-2027"];

// Các route tự quản lý thanh góc tối giản riêng khi mở trang (không dùng Header chung).
const CUSTOM_HEADER_PREFIXES = ["/tet-2027"];

function matches(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function isChromeless(pathname: string): boolean {
  return isHome(pathname) || CHROMELESS_PREFIXES.some((p) => matches(pathname, p));
}

/** Ẩn Header chung ở các trang trải nghiệm toàn màn hình có thanh điều hướng góc riêng. */
export function ConditionalHeader() {
  const pathname = usePathname();
  return CUSTOM_HEADER_PREFIXES.some((p) => matches(pathname, p)) ? null : <Header />;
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
