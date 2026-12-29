import { CreditCard, SearchCheck, Truck, Wrench } from "lucide-react";

const PROMISES = [
  { icon: SearchCheck, title: "Kiểm tra kỹ", desc: "iCloud, MDM, Pin trước khi giao máy" },
  { icon: Wrench, title: "Fix sim trọn đời", desc: "Cho máy Lock, kể cả sau khi cập nhật iOS" },
  { icon: Truck, title: "Free ship", desc: "Giao toàn quốc, kiểm hàng khi nhận" },
  { icon: CreditCard, title: "Trả góp 0%", desc: "Qua thẻ tín dụng, phí tuỳ ngân hàng" },
];

/** 4 cam kết của cửa hàng, mỗi cam kết một biểu tượng để lướt nhanh vẫn nhận ra. */
export function PromiseBand() {
  return (
    <section aria-label="Cam kết của Dev Pồ" className="border-b border-border">
      <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-6 py-6 lg:grid-cols-4 lg:gap-8 lg:py-8">
        {PROMISES.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="flex flex-col gap-2 lg:flex-row lg:gap-3">
            <Icon className="size-6 shrink-0 text-foreground" strokeWidth={1.75} aria-hidden="true" />
            <span className="flex flex-col gap-0.5">
              <strong className="font-semibold text-foreground">{title}</strong>
              <span className="text-caption text-muted-foreground">{desc}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
