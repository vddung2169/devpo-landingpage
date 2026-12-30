"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  ChevronDown,
  Flame,
  Menu,
  Phone,
  ShieldCheck,
  Signal,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { GlobalSearch } from "./global-search";
import { CONTACT } from "@/data/contact";
import { SALE_GROUPS, SALE_PITCH, SHOP_LINKS_PAGE } from "@/data/sale-groups";

/** Liên kết chính — mua máy trước, nội dung sau. "/#..." nhảy tới khối trên trang chủ. */
const NAV_LINKS = [
  { href: "/tet-2027", label: "Tết 2027" },
  { href: "/iphonelock", label: "iPhone Lock" },
  { href: "/iphone-quoc-te", label: "iPhone Quốc tế" },
  { href: "/ipad", label: "iPad" },
  { href: "/guides", label: "Cẩm nang" },
  // xxlOnly: giữ thanh điều hướng rộng rãi ở 1280px (vẫn có sẵn ở footer và menu mobile)
  { href: "/meo-iphone-ipad", label: "Mẹo hay", xxlOnly: true },
  { href: "/#cua-hang", label: "Cửa hàng" },
];

/** Chỉ hiện trong menu mobile (desktop đã có ở footer) */
const MOBILE_EXTRA_LINKS = [
  { href: "/#lock", label: "Lock hay Quốc tế" },
  { href: "/news", label: "Tin tức" },
];

// 3 công cụ con — dùng chung cho dropdown desktop lẫn menu mobile
const TOOL_LINKS = [
  {
    href: "/cong-cu-mua-iphone/tra-gop",
    icon: Calculator,
    title: "Trả góp",
    desc: "Ước tính lãi & tổng tiền",
  },
  {
    href: "/cong-cu-mua-iphone/bypass-mdm",
    icon: ShieldCheck,
    title: "Bypass MDM",
    desc: "Skip khoá quản lý từ xa",
  },
  {
    href: "/cong-cu-mua-iphone/tu-van-may",
    icon: Sparkles,
    title: "Tư vấn máy",
    desc: "Quiz 3 câu chọn iPhone",
  },
];

// Nhóm hỗ trợ sau mua — tách khỏi TOOL_LINKS vì không thuộc bộ công cụ mua máy
const SUPPORT_LINKS = [
  {
    href: "/fix-loi",
    icon: Wrench,
    title: "Fix lỗi iPhone Lock",
    desc: "Không dịch vụ, không có sim, sim lỗi",
  },
  {
    href: "/imsi-codes",
    icon: Signal,
    title: "Mã IMSI nhà mạng",
    desc: "Tra IMSI, GID để ghép sim đúng",
  },
];

/**
 * Nội dung một mục "Công cụ" — icon vuông + tên + mô tả ngắn.
 * Chỉ trả về phần bên trong, KHÔNG tự bọc <Link>, vì ở menu mobile thẻ <Link>
 * đã do <SheetClose asChild> dựng lên — bọc thêm sẽ thành link lồng link.
 */
function ToolItemContent({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Calculator;
  title: string;
  desc: string;
}) {
  return (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface text-foreground">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="text-body font-medium text-foreground">{title}</span>
        <span className="text-caption text-muted-foreground">{desc}</span>
      </span>
    </>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Đổi trang thì đóng menu mobile (bấm link trong Sheet không tự đóng).
  useEffect(() => setIsOpen(false), [pathname]);

  // Link dạng "/#khoi" chỉ là neo trên trang chủ, không đánh dấu "đang ở trang này".
  const isActive = (href: string) =>
    !href.includes("#") &&
    (pathname === href || pathname.startsWith(`${href}/`));

  return (
    // transform-gpu: đẩy header lên compositor layer riêng, hết giật sticky
    // trên iOS Safari. backdrop-blur chỉ bật từ md trở lên — trên mobile, blur
    // phải tính lại từng frame khi nội dung (đặc biệt là ticker marquee) trượt
    // bên dưới lúc cuộn, gây rung; nền đặc 95% nhìn gần như không khác.
    <header className="sticky top-0 z-50 w-full transform-gpu border-b border-border bg-background/95 md:backdrop-blur-xl md:supports-[backdrop-filter]:bg-background/85">
      <div className="site-header-bar container-page flex h-16 items-center justify-between gap-3 lg:h-18">
        {/* --- Logo + menu desktop --- */}
        <div className="flex min-w-0 items-center gap-2 xl:gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-md"
            aria-label="Dev Pồ — về trang chủ"
          >
            <Image
              src="/devpo_logo.jpg"
              alt="Dev Pồ - Cửa hàng iPhone Lock, iPhone Quốc tế và iPad tại TP.HCM"
              width={137}
              height={56}
              priority
              className="site-header-logo h-9 w-auto lg:h-11 dark:hidden"
            />
            <Image
              src="/devpo_logo_white.png"
              alt="Dev Pồ - Cửa hàng iPhone Lock, iPhone Quốc tế và iPad tại TP.HCM"
              width={137}
              height={56}
              loading="lazy" // chỉ hiện ở giao diện tối
              className="site-header-logo hidden h-7 w-auto dark:block"
            />
          </Link>

          <nav
            aria-label="Điều hướng chính"
            className="hidden shrink-0 items-center gap-0.5 whitespace-nowrap lg:flex xl:gap-1"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-2 py-2 text-body font-medium transition-colors xl:px-2.5",
                  "xxlOnly" in link && link.xxlOnly && "hidden 2xl:inline-flex",
                  isActive(link.href)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* "Công cụ" mở dropdown công cụ + hỗ trợ sau mua.
                modal={false}: bản modal khoá cuộn bằng cách đặt overflow:hidden
                lên <body>, làm header sticky "rơi" về đầu trang khi đang cuộn
                giữa trang -> menu bị đẩy ra ngoài màn hình, không bấm được. */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className="group flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-body font-medium text-muted-foreground outline-none transition-colors hover:text-foreground data-[state=open]:text-foreground xl:px-2.5">
                Công cụ
                <ChevronDown
                  className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-72 rounded-xl p-2 shadow-e3"
              >
                {TOOL_LINKS.map((tool) => (
                  <DropdownMenuItem
                    key={tool.href}
                    asChild
                    className="cursor-pointer rounded-lg p-2.5"
                  >
                    <Link href={tool.href} className="flex items-center gap-3">
                      <ToolItemContent {...tool} />
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuLabel className="px-2.5 pb-1 pt-3 text-caption font-semibold text-muted-foreground">
                  Sau khi mua
                </DropdownMenuLabel>
                {SUPPORT_LINKS.map((item) => (
                  <DropdownMenuItem
                    key={item.href}
                    asChild
                    className="cursor-pointer rounded-lg p-2.5"
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <ToolItemContent {...item} />
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        {/* --- Tìm kiếm + chế độ sáng/tối + menu mobile --- */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <GlobalSearch />
          <ThemeToggle />

          {/* Nhóm săn deal — nút cam nổi bật, mở danh sách nhóm Zalo / kênh báo giá */}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              aria-label="Vào nhóm nhận deal hot"
              className="inline-flex size-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#ff5a1f] text-caption font-semibold text-white outline-none transition-colors hover:bg-[#e64a12] focus-visible:ring-2 focus-visible:ring-[#ff5a1f]/50 sm:size-auto sm:min-h-10 sm:px-3.5"
            >
              <Flame className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Nhóm deal hot</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="w-[min(20rem,calc(100vw-1.5rem))] rounded-xl p-2 shadow-e3">
              <div className="px-2.5 pb-2 pt-1.5">
                <p className="text-body font-semibold text-foreground">{SALE_PITCH.title}</p>
                <p className="text-caption text-muted-foreground">{SALE_PITCH.body}</p>
              </div>
              {SALE_GROUPS.map((g) => (
                <DropdownMenuItem key={g.key} asChild className="cursor-pointer rounded-lg p-2.5">
                  <a href={g.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <Image src={g.icon} alt="" width={36} height={36} className="size-9 shrink-0 rounded-full object-cover" />
                    <span className="flex flex-1 flex-col">
                      <span className="text-body font-medium text-foreground">{g.name}</span>
                      <span className="text-caption text-muted-foreground">{g.note}</span>
                    </span>
                    <span className="rounded-full bg-foreground px-2.5 py-1 text-caption font-semibold text-background">Vào</span>
                  </a>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild className="cursor-pointer justify-center rounded-lg p-2.5 text-caption text-muted-foreground">
                <a href={SHOP_LINKS_PAGE} target="_blank" rel="noopener noreferrer">
                  Toàn bộ thông tin shop <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Nút gọi số chính — hiện số từ sm, thu về icon ở lg (nav desktop chiếm chỗ), hiện lại từ xl. Máy hẹp dưới 360px thì ẩn, đã có nút Gọi ở thanh dưới màn hình */}
          <a
            href={CONTACT.tel}
            aria-label={`Gọi Dev Pồ ${CONTACT.phone}`}
            className="inline-flex size-10 max-[359px]:hidden items-center justify-center gap-2 rounded-full bg-surface font-mono text-caption font-semibold text-foreground transition-colors hover:bg-surface-strong sm:size-auto sm:min-h-10 sm:px-4 lg:size-10 lg:px-0 xl:size-auto xl:px-4"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline lg:hidden xl:inline">{CONTACT.phone}</span>
          </a>

          {/* Menu mobile dạng Sheet: cao hết màn hình, dễ chạm hơn dropdown nhỏ */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Mở menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[min(20rem,88vw)] gap-0 overflow-y-auto p-0 [&>button:first-of-type]:hidden"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <SheetTitle className="text-h4">Menu</SheetTitle>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Đóng menu">
                    <X className="size-5" aria-hidden="true" />
                  </Button>
                </SheetClose>
              </div>

              <nav aria-label="Điều hướng chính" className="flex flex-col p-3">
                <SheetClose asChild>
                  <Link
                    href="/"
                    className="rounded-lg px-3 py-3 text-lead font-medium text-foreground transition-colors hover:bg-surface"
                  >
                    Trang chủ
                  </Link>
                </SheetClose>

                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-3 text-lead font-medium transition-colors hover:bg-surface",
                        isActive(link.href)
                          ? "bg-surface text-foreground"
                          : "text-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}

                {MOBILE_EXTRA_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className="rounded-lg px-3 py-3 text-lead font-medium text-foreground transition-colors hover:bg-surface"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}

                {/* Nhóm săn deal — khối cam trong menu mobile */}
                <div className="mx-1 mt-4 rounded-xl bg-[#ff5a1f]/10 p-3">
                  <p className="flex items-center gap-1.5 text-body font-semibold text-foreground">
                    <Flame className="size-4 text-[#ff5a1f]" aria-hidden="true" />
                    {SALE_PITCH.title}
                  </p>
                  <p className="mt-0.5 text-caption text-muted-foreground">Giá xả, máy mới về báo trong nhóm trước.</p>
                  <div className="mt-2 flex flex-col gap-1">
                    {SALE_GROUPS.map((g) => (
                      <a
                        key={g.key}
                        href={g.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-lg bg-background px-2.5 py-2 transition-colors hover:bg-surface"
                      >
                        <Image src={g.icon} alt="" width={28} height={28} className="size-7 shrink-0 rounded-full object-cover" />
                        <span className="flex-1 text-body font-medium text-foreground">{g.name}</span>
                        <span className="text-caption font-semibold text-[#ff5a1f]">Vào</span>
                      </a>
                    ))}
                    <a
                      href={SHOP_LINKS_PAGE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 px-2.5 pt-1.5 text-caption text-muted-foreground hover:text-foreground"
                    >
                      Toàn bộ thông tin shop <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <p className="px-3 pb-2 pt-5 text-caption font-semibold text-muted-foreground">
                  Trước khi mua
                </p>
                {TOOL_LINKS.map((tool) => (
                  <SheetClose asChild key={tool.href}>
                    <Link
                      href={tool.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <ToolItemContent {...tool} />
                    </Link>
                  </SheetClose>
                ))}

                <p className="px-3 pb-2 pt-5 text-caption font-semibold text-muted-foreground">
                  Sau khi mua
                </p>
                {SUPPORT_LINKS.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <ToolItemContent {...item} />
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
