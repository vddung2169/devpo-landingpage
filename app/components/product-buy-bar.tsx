import { Phone } from "lucide-react";

import { CONTACT } from "@/data/contact";

/**
 * Thanh mua dưới đáy ở trang từng máy trên điện thoại, thay cho thanh liên hệ chung:
 * cuộn tới đâu cũng thấy giá máy đang xem. Dùng class contact-dock để trang chừa chỗ sẵn.
 */
export function ProductBuyBar({ name, price, zaloLink }: { name: string; price: string; zaloLink: string }) {
  return (
    <aside
      aria-label="Mua máy này"
      className="contact-dock fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-border bg-background px-gutter pb-[calc(env(safe-area-inset-bottom)+0.625rem)] pt-2.5 lg:hidden"
    >
      <p className="min-w-0 flex-1">
        <span className="block truncate text-caption text-muted-foreground">{name}</span>
        <span className="block font-bold tabular-nums text-price">{price}</span>
      </p>
      <a href={CONTACT.tel} aria-label="Gọi cửa hàng" className="grid size-12 shrink-0 place-items-center rounded-full border border-border-strong active:bg-surface">
        <Phone className="size-5" aria-hidden="true" />
      </a>
      <a href={zaloLink} target="_blank" rel="noopener noreferrer" className="grid h-12 shrink-0 place-items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground active:opacity-85">
        Nhắn Zalo
      </a>
    </aside>
  );
}
