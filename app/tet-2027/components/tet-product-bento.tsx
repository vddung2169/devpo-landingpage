import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { CONTACT } from "@/data/contact";
import { cn } from "@/lib/utils";
import type { TetShowcaseProduct } from "../tet-data";
import styles from "../tet-2027.module.css";

interface TetProductBentoProps {
  products: TetShowcaseProduct[];
}

/**
 * Khối 3 (Dense Asymmetric Bento Grid): Tuyển chọn máy chụp ảnh, quay phim và biếu Tết 2027.
 * Ô đầu tiên dẫn dắt về tỷ trọng (chiếm 2 cột trên desktop), các ô còn lại cô đọng không có khoảng trống thừa.
 */
export function TetProductBento({ products }: TetProductBentoProps) {
  const lead = products.find((item) => item.featured) ?? products[0];
  const rest = products.filter((item) => item.slug !== lead?.slug);

  if (!lead) return null;

  return (
    <section
      id="may-tet"
      aria-labelledby="bento-heading"
      className={cn(
        "scroll-mt-20 border-b border-[var(--tet-border)] bg-[var(--tet-silk-soft)] py-[clamp(3.5rem,2.2rem+4vw,6rem)]",
        styles.deferredBand,
      )}
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2
              id="bento-heading"
              className="text-[clamp(1.75rem,1.25rem+2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--tet-ink)] text-balance"
            >
              Năm mẫu máy sẵn kho cho mùa du Xuân 2027.
            </h2>
            <p className="mt-3 max-w-[62ch] text-lead text-[var(--tet-ink-muted)] text-pretty">
              Toàn bộ giá đọc trực tiếp từ bảng giá hiện hành của Dev Pồ, kèm cam kết mở máy kiểm
              tra ngoại hình, pin và IMEI ngay trước mặt bạn.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-[var(--tet-border)] bg-[var(--tet-silk-card)] px-5 text-caption font-semibold text-[var(--tet-ink)] transition-colors hover:border-[var(--tet-vermilion)] hover:text-[var(--tet-vermilion)]"
          >
            Xem toàn bộ kho máy
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Lưới Bento bất đối xứng: 1 ô chính 2 cột x 2 hàng + 4 ô phụ xếp khít hoàn hảo */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Ô dẫn dắt (Lead Flagship) */}
          <article
            className={cn(
              "group flex flex-col justify-between rounded-2xl border border-[var(--tet-border-dark)] bg-[var(--tet-lacquer)] p-6 text-[var(--tet-ivory)] sm:p-8 lg:col-span-6 lg:row-span-2",
              styles.scrollReveal,
            )}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tet-gold)]/35 bg-[var(--tet-gold)]/12 px-3 py-1 text-caption font-semibold text-[var(--tet-gold)]">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {lead.categoryLabel}
                </span>
                {lead.savingsLabel && (
                  <span className="rounded-full bg-[var(--tet-vermilion)] px-3 py-1 text-caption font-semibold text-[var(--tet-ivory)]">
                    {lead.savingsLabel}
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-[clamp(1.5rem,1.2rem+1vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.02em]">
                {lead.name}
              </h3>
              <p className="mt-2 text-body text-[var(--tet-ivory-muted)] max-w-[46ch]">
                {lead.highlightNote}
              </p>
            </div>

            <div className="relative mx-auto my-6 aspect-square w-full max-w-[18.5rem] overflow-hidden rounded-xl bg-[var(--tet-silk)]">
              <Image
                src={lead.image}
                alt={lead.name}
                width={420}
                height={420}
                loading="lazy"
                className="h-full w-full object-cover mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="border-t border-[var(--tet-border-dark)] pt-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-caption text-[var(--tet-ivory-muted)]">{lead.specLine}</p>
                  <p
                    className={cn(
                      "mt-1 font-mono text-[clamp(1.35rem,1.1rem+0.8vw,1.85rem)] font-bold text-[var(--tet-gold)]",
                      styles.tabularNums,
                    )}
                  >
                    {lead.priceFrom}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/products/${lead.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--tet-gold)] px-5 text-caption font-semibold text-[var(--tet-lacquer-deep)] transition-opacity hover:opacity-90"
                  >
                    Xem chi tiết
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={CONTACT.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--tet-ivory)]/30 px-4 text-caption font-semibold text-[var(--tet-ivory)] transition-colors hover:bg-[var(--tet-ivory)]/10"
                  >
                    Giữ máy
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* 4 ô vệ tinh xếp chặt 2x2 bên phải */}
          {rest.map((item) => (
            <article
              key={item.slug}
              className={cn(
                "group flex flex-col justify-between rounded-2xl border border-[var(--tet-border)] bg-[var(--tet-silk-card)] p-5 transition-colors hover:border-[var(--tet-vermilion)]/60 lg:col-span-3",
                styles.scrollReveal,
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-caption font-semibold text-[var(--tet-gold-ink)]">
                    {item.categoryLabel}
                  </span>
                  {item.savingsLabel && (
                    <span className="rounded-full bg-[var(--tet-vermilion-soft)] px-2.5 py-0.5 text-[0.75rem] font-semibold text-[var(--tet-vermilion)]">
                      {item.savingsLabel}
                    </span>
                  )}
                </div>

                <div className="relative my-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-[var(--tet-silk)] p-3">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={280}
                    height={210}
                    loading="lazy"
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <h3 className="text-h4 font-bold text-[var(--tet-ink)]">{item.name}</h3>
                <p className="mt-1.5 text-caption leading-relaxed text-[var(--tet-ink-muted)]">
                  {item.highlightNote}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--tet-border)] pt-3.5">
                <p className="text-[0.75rem] text-[var(--tet-ink-muted)]">{item.specLine}</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-body font-bold text-[var(--tet-vermilion)]",
                      styles.tabularNums,
                    )}
                  >
                    {item.priceFrom}
                  </span>
                  <Link
                    href={`/products/${item.slug}`}
                    aria-label={`Xem chi tiết ${item.name}`}
                    className="inline-flex min-h-9 items-center gap-1 text-caption font-semibold text-[var(--tet-ink)] transition-colors hover:text-[var(--tet-vermilion)]"
                  >
                    Chi tiết
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-caption text-[var(--tet-ink-muted)]">
          <CheckCircle2 className="size-4 shrink-0 text-[var(--tet-vermilion)]" aria-hidden="true" />
          Đổi máy cũ lên đời hỗ trợ định giá ngay tại Tân Bình hoặc qua video Zalo trước khi giao.
        </p>
      </div>
    </section>
  );
}
