import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, MapPin, Phone } from "lucide-react";

import { CONTACT } from "@/data/contact";
import { cn } from "@/lib/utils";
import { TET_SCHEDULE_ROWS } from "../tet-data";
import styles from "../tet-2027.module.css";

/**
 * Khối 5 (Typographic Index List) + Khối 6 (Full-Bleed Atmospheric Finale):
 * Lịch phục vụ Tết Đinh Mùi 2027 minh bạch và khung khép trang với nền đèn lồng hoa mai Sài Gòn.
 */
export function TetScheduleAndFinale() {
  return (
    <>
      {/* Khối 5: Index / Typographic List (Lịch hoạt động & giao máy Tết) */}
      <section
        id="lich-tet"
        aria-labelledby="schedule-heading"
        className={cn(
          "bg-[var(--tet-silk)] py-[clamp(3.5rem,2.2rem+4vw,6rem)]",
          styles.deferredBand,
        )}
      >
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="schedule-heading"
                className="text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--tet-ink)] text-balance"
              >
                Lịch giao máy và hỗ trợ dịp Tết 2027.
              </h2>
              <p className="mt-4 max-w-[42ch] text-body leading-relaxed text-[var(--tet-ink-muted)] text-pretty">
                Sắp xếp thời gian ghé shop hoặc đặt gửi nhà xe sớm để nhận máy kịp trước đêm Giao
                thừa Thứ Sáu 05/02/2027.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 text-caption text-[var(--tet-ink)]">
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 font-medium text-[var(--tet-ink)] hover:text-[var(--tet-vermilion)]"
                >
                  <MapPin className="size-4 shrink-0 text-[var(--tet-vermilion)]" aria-hidden="true" />
                  {CONTACT.address}
                </a>
                <a
                  href={CONTACT.tel}
                  className="inline-flex min-h-10 items-center gap-2 font-mono font-semibold text-[var(--tet-ink)] hover:text-[var(--tet-vermilion)]"
                >
                  <Phone className="size-4 shrink-0 text-[var(--tet-vermilion)]" aria-hidden="true" />
                  {CONTACT.phone}
                </a>
              </div>
            </div>

            <ol className="divide-y divide-[var(--tet-border)] border-y border-[var(--tet-border)] lg:col-span-8">
              {TET_SCHEDULE_ROWS.map((row) => (
                <li
                  key={row.id}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-start gap-2 sm:col-span-4">
                    <CalendarClock
                      className="mt-0.5 size-4 shrink-0 text-[var(--tet-vermilion)]"
                      aria-hidden="true"
                    />
                    <span className="text-caption font-semibold text-[var(--tet-gold-ink)]">
                      {row.period}
                    </span>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="text-h4 font-bold text-[var(--tet-ink)]">{row.title}</h3>
                    <p className="mt-1.5 max-w-[60ch] text-body leading-relaxed text-[var(--tet-ink-muted)]">
                      {row.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Khối 6: Full-Bleed Atmospheric Finale */}
      <section aria-labelledby="finale-heading" className={styles.finaleSection}>
        <Image
          src="/tet-2027/tet-finale.webp"
          alt="Không khí đèn lồng và hoa mai vàng Sài Gòn đón Giao thừa Đinh Mùi 2027"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-bottom"
        />
        <div className={styles.finaleVeil} aria-hidden="true" />

        <div className="container-page relative z-10 flex min-h-[72vh] flex-col items-center justify-center py-[clamp(4.5rem,3rem+5vw,7.5rem)] text-center">
          <h2
            id="finale-heading"
            className="max-w-[20ch] text-[clamp(2rem,1.4rem+2.6vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--tet-ivory)] text-balance"
          >
            Chúc bạn năm mới Đinh Mùi an khang và chọn được chiếc máy ưng ý.
          </h2>
          <p className="mt-5 max-w-[54ch] text-lead text-[var(--tet-ivory-muted)] text-pretty">
            Nhắn ngân sách và đời máy bạn đang quan tâm, Dev Pồ gửi ngay 2 đến 3 lựa chọn kèm video
            quay thực tế để bạn an tâm chốt trước Tết.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={CONTACT.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--tet-gold)] px-7 text-body font-semibold text-[var(--tet-lacquer-deep)] transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              Nhắn Zalo báo giá Tết
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={CONTACT.tel}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--tet-ivory)]/35 bg-[var(--tet-lacquer-deep)]/50 px-6 font-mono text-body font-semibold text-[var(--tet-ivory)] transition-colors hover:bg-[var(--tet-ivory)]/12"
            >
              <Phone className="size-4" aria-hidden="true" />
              {CONTACT.phone}
            </a>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center rounded-full border border-[var(--tet-ivory)]/25 px-6 text-body font-medium text-[var(--tet-ivory)] transition-colors hover:bg-[var(--tet-ivory)]/10"
            >
              Về trang chủ Dev Pồ
            </Link>
          </div>

          <footer className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[var(--tet-ivory)]/15 pt-8 text-caption text-[var(--tet-ivory-muted)]">
            <Link href="/iphonelock" className="hover:text-[var(--tet-ivory)]">
              iPhone Lock
            </Link>
            <Link href="/iphone-quoc-te" className="hover:text-[var(--tet-ivory)]">
              iPhone Quốc tế
            </Link>
            <Link href="/ipad" className="hover:text-[var(--tet-ivory)]">
              iPad
            </Link>
            <Link href="/cong-cu-mua-iphone/tra-gop" className="hover:text-[var(--tet-ivory)]">
              Tính trả góp
            </Link>
            <Link href="/fix-loi" className="hover:text-[var(--tet-ivory)]">
              Fix lỗi sim ghép
            </Link>
          </footer>
        </div>
      </section>
    </>
  );
}
