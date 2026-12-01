import Image from "next/image";
import { ArrowRight, ArrowUpRight, Flame } from "lucide-react";

import { SALE_GROUPS, SALE_PITCH, SHOP_LINKS_PAGE, type SaleGroup } from "@/data/sale-groups";
import { cn } from "@/lib/utils";

/**
 * Các khối mời khách vào nhóm săn deal (Zalo + 2 kênh báo giá Messenger).
 * Link nằm ở data/sale-groups.ts.
 */

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function GroupIcon({ group, size = 36 }: { group: SaleGroup; size?: number }) {
  return (
    <Image
      src={group.icon}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full bg-background object-cover"
      style={{ width: size, height: size }}
    />
  );
}

/** Nhãn "🔥 Deal hot" nhỏ phía trên tiêu đề. */
function HotTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-[#ff5a1f] px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-white",
        className,
      )}
    >
      <Flame className="size-3" aria-hidden="true" />
      Deal hot
    </span>
  );
}

/** Thẻ lớn cho banner phải (nền tối, nổi bật nhất trong banner). */
export function SaleGroupsRailCard() {
  return (
    <section
      aria-label={SALE_PITCH.title}
      className="overflow-hidden rounded-media bg-foreground p-3.5 text-background shadow-e3"
    >
      <HotTag />
      <p className="mt-2 text-base font-semibold leading-snug tracking-tight">{SALE_PITCH.title}</p>
      <p className="mt-1 text-[0.75rem] leading-relaxed text-background/70">
        Máy mới về, giá xả được báo trong nhóm trước khi lên web.
      </p>
      <ul className="mt-3 flex flex-col gap-1.5">
        {SALE_GROUPS.map((g) => (
          <li key={g.key}>
            <a
              href={g.href}
              {...ext}
              className="group flex items-center gap-2.5 rounded-xl bg-background/10 p-1.5 pr-2.5 transition-colors hover:bg-background/20"
            >
              <GroupIcon group={g} size={28} />
              <span className="min-w-0 flex-1 text-[0.8125rem] font-semibold leading-tight">{g.short}</span>
              <ArrowRight className="size-3.5 shrink-0 text-background/70 transition-transform group-hover:translate-x-0.5 group-hover:text-background" />
            </a>
          </li>
        ))}
      </ul>
      <a
        href={SHOP_LINKS_PAGE}
        {...ext}
        className="mt-2.5 flex items-center justify-center gap-1 text-[0.75rem] font-medium text-background/70 hover:text-background"
      >
        Toàn bộ thông tin shop <ArrowUpRight className="size-3" />
      </a>
    </section>
  );
}

/** Nút gọn cho banner trái: một nút chính vào nhóm Zalo. */
export function SaleGroupsRailButton({ className }: { className?: string }) {
  const zalo = SALE_GROUPS[0];
  return (
    <a
      href={zalo.href}
      {...ext}
      className={cn(
        "group flex items-center gap-2 rounded-media border-2 border-[#ff5a1f] bg-[#ff5a1f]/8 p-2.5 transition-colors hover:bg-[#ff5a1f]/15",
        className,
      )}
    >
      <GroupIcon group={zalo} size={32} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 whitespace-nowrap text-[0.8125rem] font-bold text-foreground">
          <Flame className="size-3.5 text-[#ff5a1f]" aria-hidden="true" />
          Nhóm săn deal
        </span>
        <span className="block text-[0.75rem] leading-snug text-muted-foreground">Giá xả báo trong nhóm trước</span>
      </span>
    </a>
  );
}

/** Dải cuối cửa sổ quảng cáo trên màn nhỏ (nền tối). */
export function SaleGroupsPopupStrip({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-4 rounded-2xl bg-background/10 p-3">
      <p className="flex items-center gap-1.5 text-sm font-semibold">
        <Flame className="size-4 text-[#ff7a45]" aria-hidden="true" />
        {SALE_PITCH.title}
      </p>
      <p className="mt-0.5 text-[0.75rem] text-background/70">Giá xả, máy mới về báo trong nhóm trước.</p>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {SALE_GROUPS.map((g) => (
          <a
            key={g.key}
            href={g.href}
            {...ext}
            onClick={onNavigate}
            className="flex flex-col items-center gap-1 rounded-xl bg-background px-1 py-2 text-center text-[0.6875rem] font-semibold leading-tight text-foreground transition-colors hover:bg-background/90"
          >
            <GroupIcon group={g} size={26} />
            {g.short}
          </a>
        ))}
      </div>
    </div>
  );
}

/** Khối ngang trên trang chủ / trang nội dung. */
export function SaleGroupsBand({ className }: { className?: string }) {
  return (
    <section aria-labelledby="nhom-deal-title" className={cn("container-page py-[clamp(2rem,1.5rem+2vw,3.5rem)]", className)}>
      <div className="grid gap-6 overflow-hidden rounded-media bg-foreground p-6 text-background shadow-e3 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-10">
        <div>
          <HotTag />
          <h2 id="nhom-deal-title" className="text-h2 mt-3 text-balance">
            {SALE_PITCH.title}
          </h2>
          <p className="text-lead mt-3 text-pretty text-background/75">{SALE_PITCH.body}</p>
          <a
            href={SHOP_LINKS_PAGE}
            {...ext}
            className="mt-4 inline-flex items-center gap-1 text-[0.875rem] font-medium text-background/75 underline-offset-4 hover:text-background hover:underline"
          >
            Xem toàn bộ thông tin shop <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
          {SALE_GROUPS.map((g) => (
            <li key={g.key}>
              <a
                href={g.href}
                {...ext}
                className="group flex items-center gap-3 rounded-2xl bg-background p-3 text-foreground transition-transform hover:-translate-y-0.5"
              >
                <GroupIcon group={g} size={44} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{g.name}</span>
                  <span className="block text-[0.8125rem] text-muted-foreground">{g.note}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-[0.8125rem] font-semibold text-background">
                  Vào nhóm <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Danh sách cho footer (kế thừa màu chữ của footer). */
export function SaleGroupsFooterList({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={cn("flex flex-col gap-1.5", className)}>
      {SALE_GROUPS.map((g) => (
        <li key={g.key}>
          <a href={g.href} {...ext} className={cn("flex min-h-9 items-center gap-2.5 transition-colors", itemClassName)}>
            <GroupIcon group={g} size={24} />
            {g.name}
            <span className="opacity-60">· {g.note}</span>
          </a>
        </li>
      ))}
      <li>
        <a href={SHOP_LINKS_PAGE} {...ext} className={cn("flex min-h-9 items-center gap-1 transition-colors", itemClassName)}>
          Toàn bộ thông tin shop <ArrowUpRight className="size-3.5" />
        </a>
      </li>
    </ul>
  );
}
