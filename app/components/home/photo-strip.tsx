"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { FEEDBACK_PHOTOS } from "./home-data";
import styles from "./home.module.css";

/** Số ảnh có sẵn trong trang; phần còn lại chỉ dựng khi khách cuộn gần tới. */
const FIRST_PHOTOS = 8;

/**
 * Dải ảnh khách tràn hết bề ngang màn hình, chạy chậm, rê chuột thì dừng.
 * Dải cần lặp 2 lần để chạy liền mạch (100 ảnh), nên không dựng sẵn từ đầu.
 */
export function PhotoStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const photos = near ? [...FEEDBACK_PHOTOS, ...FEEDBACK_PHOTOS] : FEEDBACK_PHOTOS.slice(0, FIRST_PHOTOS);

  return (
    <div ref={ref} className={cn("overflow-hidden", styles.marquee)}>
      <ul className={cn(styles.marqueeTrack, near && styles.running)}>
        {photos.map((file, i) => {
          const isCopy = i >= FEEDBACK_PHOTOS.length;
          return (
            <li key={`${file}-${isCopy ? "b" : "a"}`} aria-hidden={isCopy || undefined} className="shrink-0 pr-4 md:pr-5">
              <span className="relative block h-64 w-48 overflow-hidden rounded-xl bg-surface md:h-80 md:w-60">
                <Image
                  src={`/feedback/${file}.JPG`}
                  alt={isCopy ? "" : `Khách nhận máy tại Dev Pồ, ảnh ${i + 1}`}
                  fill
                  sizes="(max-width: 767px) 192px, 240px"
                  loading="lazy"
                  className="object-cover"
                />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
