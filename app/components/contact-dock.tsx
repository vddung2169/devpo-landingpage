import { CONTACT } from "@/data/contact";

/**
 * Thanh liên hệ dưới đáy trên điện thoại và tablet, dùng chung cho mọi trang.
 * Nền đặc, không làm mờ: thanh đè lên nội dung đang cuộn, làm mờ phải vẽ lại từng khung hình.
 */
export function ContactDock() {
  const item = "grid min-h-12 place-items-center rounded-full text-[0.875rem] font-semibold";
  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="contact-dock fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-40 mx-auto grid max-w-md grid-cols-[1fr_1.4fr_1fr] gap-1.5 rounded-full border border-border bg-background p-1.5 shadow-e3 lg:hidden"
    >
      <a href={CONTACT.tel} className={item}>Gọi</a>
      <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer" className={`${item} bg-primary text-primary-foreground`}>Zalo báo giá</a>
      <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer" className={item}>Messenger</a>
    </nav>
  );
}
