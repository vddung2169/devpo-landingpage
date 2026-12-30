"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Home } from "lucide-react";

import { CONTACT } from "@/data/contact";
import { cn } from "@/lib/utils";
import { TET_2027_TARGET_ISO } from "../tet-data";
import styles from "../tet-2027.module.css";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeCountdown(nowMs: number): CountdownParts {
  const targetMs = new Date(TET_2027_TARGET_ISO).getTime();
  const diff = Math.max(0, targetMs - nowMs);
  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, arrived: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Khối 1 (Bìa Xuân Đinh Mùi 2027):
 * - Dùng một khung nền thống nhất sắc nét, đứng yên khi di chuột (không tách lớp mờ).
 * - Giữ đầu trang hoàn toàn thông thoáng ở p = 0; chỉ hiện thanh góc tối giản sau khi cuộn.
 * - Tự động cuộn mượt xuống khối sản phẩm (#may-tet) sau 2 giây nếu khách chưa tự tương tác.
 */
export function TetParallaxHero() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(new Date("2026-12-30T10:30:00+07:00").getTime()),
  );

  // Đồng hồ đếm ngược tới Giao thừa Đinh Mùi 2027 (00:00 ngày 06/02/2027)
  useEffect(() => {
    const sync = () => setCountdown(computeCountdown(Date.now()));
    sync();
    const timer = window.setInterval(sync, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Hiện thanh góc tối giản khi người dùng bắt đầu cuộn xuống khỏi khung mở màn
  useEffect(() => {
    const onScroll = () => {
      setHeaderVisible(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tự động cuộn xuống khối sản phẩm (#may-tet) sau đúng 2 giây khi mới vào đầu trang.
  // Hủy ngay nếu khách đã tự cuộn, chạm màn hình, bấm nút hoặc mở trang bằng anchor #hash.
  useEffect(() => {
    if (window.location.hash || window.scrollY > 24) return;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };

    const timerId = window.setTimeout(() => {
      if (cancelled || window.scrollY > 24) return;
      const target = document.getElementById("may-tet");
      if (!target) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }, 2000);

    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });
    window.addEventListener("pointerdown", cancel, { passive: true, once: true });
    window.addEventListener("keydown", cancel, { once: true });

    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return (
    <>
      {/* Thanh góc tối giản — ẩn ở p = 0, hiện sau khi cuộn để giữ ảnh mở màn toàn khung */}
      <header
        aria-label="Điều hướng nhanh trang Tết 2027"
        inert={!headerVisible}
        className={cn(styles.cornerHeader, headerVisible && styles.cornerHeaderVisible)}
      >
        <div
          className={cn(
            "container-page flex items-center justify-between gap-4 pt-5 pb-3",
            styles.cornerHeaderInner,
          )}
        >
          <a
            href="#dau-trang"
            className={cn(
              "inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[var(--tet-ivory)]/20 bg-[var(--tet-lacquer-deep)]/82 px-4 backdrop-blur-md transition-colors hover:border-[var(--tet-gold)]",
              styles.cornerHeaderInteractive,
            )}
            aria-label="Lên đầu trang Tết Đinh Mùi 2027"
          >
            <Image
              src="/devpo_logo_white.png"
              alt="Dev Pồ"
              width={110}
              height={44}
              className="h-6 w-auto"
            />
            <span className="hidden text-caption font-semibold text-[var(--tet-gold)] sm:inline">
              Xuân 2027
            </span>
          </a>

          <div className={cn("flex items-center gap-2", styles.cornerHeaderInteractive)}>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--tet-ivory)]/25 bg-[var(--tet-lacquer-deep)]/82 px-4 text-caption font-semibold text-[var(--tet-ivory)] backdrop-blur-md transition-colors hover:border-[var(--tet-ivory)]"
            >
              <Home className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Trang chủ</span>
            </Link>
            <a
              href={CONTACT.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--tet-gold)] px-4 text-caption font-semibold text-[var(--tet-lacquer-deep)] transition-opacity hover:opacity-90"
            >
              Nhắn Zalo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section
        id="dau-trang"
        aria-labelledby="tet-hero-title"
        className={styles.heroSection}
      >
        {/* Một ảnh nền thống nhất ở tỷ lệ gốc 1:1 (không tách lớp mờ, không scale overscan) */}
        <div className={styles.stageFrame} aria-hidden="true">
          <div className={styles.planeBase}>
            <Image
              src="/tet-2027/hero-scene.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              quality={92}
              className="object-cover object-right"
            />
          </div>

          {/* Lớp làm dịu nền nhẹ phía sau vùng chữ */}
          <div className={styles.copyVeil} />
        </div>

        {/* Nội dung chính nằm trong vùng thoáng trái-trên */}
        <div
          className={cn(
            "container-page py-[clamp(3.25rem,5vh,5.5rem)]",
            styles.heroContent,
          )}
        >
          <div className="max-w-3xl">
            <div className={styles.titleLayer}>
              <h1 id="tet-hero-title" className={cn(styles.monumentalTitle, "text-[var(--tet-ivory)]")}>
                Xuân Đinh Mùi
                <span className="block text-[var(--tet-gold)]">2027</span>
              </h1>
            </div>

            <p className="mt-5 max-w-[48ch] text-lead text-[var(--tet-ivory)]/90 text-pretty">
              Đổi iPhone Lock, Quốc tế và iPad cùng Dev Pồ tại Tân Bình. Kiểm tra máy trực tiếp
              trước khi nhận, giữ lại tiền triệu du xuân cùng gia đình.
            </p>

            {/* Đếm ngược tới Giao thừa Mùng 1 Tết Đinh Mùi (06/02/2027) */}
            <div
              aria-label="Đếm ngược đến Giao thừa Tết Đinh Mùi 2027"
              className="mt-7 inline-grid grid-cols-4 gap-2.5 rounded-2xl border border-[var(--tet-gold)]/28 bg-[var(--tet-lacquer-deep)]/78 p-3.5 backdrop-blur-md sm:gap-4 sm:px-5 sm:py-4"
            >
              {[
                { value: String(countdown.days), unit: "Ngày" },
                { value: pad2(countdown.hours), unit: "Giờ" },
                { value: pad2(countdown.minutes), unit: "Phút" },
                { value: pad2(countdown.seconds), unit: "Giây" },
              ].map((cell) => (
                <div key={cell.unit} className="min-w-[3.75rem] text-center sm:min-w-[4.5rem]">
                  <span
                    className={cn(
                      "block font-mono text-[clamp(1.35rem,1rem+1.4vw,2rem)] font-bold leading-none text-[var(--tet-gold)]",
                      styles.tabularNums,
                    )}
                  >
                    {cell.value}
                  </span>
                  <span className="mt-1.5 block text-[0.75rem] font-medium text-[var(--tet-ivory-muted)]">
                    {cell.unit}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--tet-gold)] px-7 text-body font-semibold text-[var(--tet-lacquer-deep)] transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                Nhắn Zalo giữ giá Tết
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#may-tet"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--tet-ivory)]/35 bg-[var(--tet-lacquer-deep)]/60 px-6 text-body font-semibold text-[var(--tet-ivory)] backdrop-blur-sm transition-colors hover:bg-[var(--tet-ivory)]/12"
              >
                Xem máy sẵn kho
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-caption text-[var(--tet-ivory-muted)]">
              Mùng 1 Tết Đinh Mùi: Thứ Bảy 06/02/2027 · Mở cửa Tân Bình{" "}
              {CONTACT.hours.replace(/[–—]/g, "-")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
