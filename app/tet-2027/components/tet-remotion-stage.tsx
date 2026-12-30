"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Player } from "@remotion/player";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";

import { CONTACT } from "@/data/contact";
import { cn, formatVND } from "@/lib/utils";
import {
  TET_GREETING_PRESETS,
  tetReelPropsSchema,
  type TetCompareModel,
  type TetReelProps,
} from "../tet-data";
import { Tet2027Reel } from "./tet-reel-composition";
import styles from "../tet-2027.module.css";

interface TetRemotionStageProps {
  models: TetCompareModel[];
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

const formatDot = (value: number) => formatVND(value).replace(/,/g, ".");

/**
 * Khối 2 (Asymmetric 7/5 Split): Trình phát Remotion Player tương tác trực tiếp.
 * Khách đổi dòng iPhone, nhập tên và chọn câu chúc để xem thiệp video Xuân 2027 cập nhật theo thời gian thực.
 */
export function TetRemotionStage({ models }: TetRemotionStageProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recipientName, setRecipientName] = useState("");
  const [presetIndex, setPresetIndex] = useState(0);

  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  const activeModel = models[selectedIndex] ?? models[0];
  const activePreset = TET_GREETING_PRESETS[presetIndex] ?? TET_GREETING_PRESETS[0];

  const inputProps: TetReelProps = useMemo(() => {
    const raw = {
      recipientName: recipientName.trim() || "Bạn thân mến",
      greetingLine: activePreset.line,
      modelLabel: activeModel.label,
      modelImage: activeModel.image,
      lockPrice: activeModel.lockPrice,
      internationalPrice: activeModel.internationalPrice,
      specLine: activeModel.spec,
    };
    const parsed = tetReelPropsSchema.safeParse(raw);
    return parsed.success ? parsed.data : raw;
  }, [activeModel, activePreset, recipientName]);

  const savedAmount = Math.max(0, activeModel.internationalPrice - activeModel.lockPrice);

  return (
    <section
      id="thiep-xuan"
      aria-labelledby="remotion-heading"
      className={cn(
        "scroll-mt-20 border-b border-[var(--tet-border)] bg-[var(--tet-silk)] py-[clamp(3.5rem,2.2rem+4vw,6rem)]",
        styles.deferredBand,
      )}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <h2
            id="remotion-heading"
            className="text-[clamp(1.75rem,1.25rem+2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--tet-ink)] text-balance"
          >
            Thử ghép thiệp Xuân Đinh Mùi kèm mức giá lên đời.
          </h2>
          <p className="mt-4 max-w-[65ch] text-lead text-[var(--tet-ink-muted)] text-pretty">
            Chọn dòng iPhone bạn đang ngắm, điền tên để xem trước đoạn phim chúc Tết dựng trực tiếp
            bằng Remotion với giá thực tế tại Dev Pồ.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Cột trái (7/12): Remotion Player */}
          <div className={cn("lg:col-span-7", styles.scrollReveal)}>
            <div className="overflow-hidden rounded-2xl border border-[var(--tet-border)] bg-[var(--tet-lacquer-deep)] shadow-[0_20px_50px_oklch(0.15_0.03_22/0.16)]">
              <div className="aspect-video w-full">
                <Player
                  component={Tet2027Reel}
                  inputProps={inputProps}
                  durationInFrames={240}
                  compositionWidth={1280}
                  compositionHeight={720}
                  fps={30}
                  loop={!reduceMotion}
                  autoPlay={!reduceMotion}
                  controls
                  acknowledgeRemotionLicense
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-caption text-[var(--tet-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Play className="size-3.5 text-[var(--tet-vermilion)]" aria-hidden="true" />
                Khung hình 30fps dựng trực tiếp theo lựa chọn của bạn
              </span>
              <span className={cn("font-mono font-semibold text-[var(--tet-vermilion)]", styles.tabularNums)}>
                Giữ lại {formatDot(savedAmount)} khi chọn máy Lock
              </span>
            </div>
          </div>

          {/* Cột phải (5/12): Bảng tùy chỉnh trực tiếp */}
          <div className="rounded-2xl border border-[var(--tet-border)] bg-[var(--tet-silk-card)] p-6 sm:p-7 lg:col-span-5">
            <div>
              <span className="text-caption font-semibold text-[var(--tet-ink)]">
                Chọn đời máy so sánh
              </span>
              <div
                role="radiogroup"
                aria-label="Chọn đời máy hiển thị trong video Tết"
                className="mt-2.5 grid grid-cols-2 gap-2"
              >
                {models.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedIndex(idx)}
                      className={cn(
                        "min-h-11 rounded-xl border px-3.5 py-2.5 text-left text-caption font-semibold transition-colors",
                        isSelected
                          ? "border-[var(--tet-vermilion)] bg-[var(--tet-vermilion)] text-[var(--tet-ivory)]"
                          : "border-[var(--tet-border)] bg-[var(--tet-silk)] text-[var(--tet-ink)] hover:border-[var(--tet-vermilion)]",
                      )}
                    >
                      iPhone {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="tet-recipient-input"
                className="block text-caption font-semibold text-[var(--tet-ink)]"
              >
                Tên hiển thị trên thiệp Xuân
              </label>
              <input
                id="tet-recipient-input"
                type="text"
                maxLength={32}
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Ví dụ: Minh Anh, Gia đình anh Tuấn..."
                className="mt-2 min-h-11 w-full rounded-xl border border-[var(--tet-border)] bg-[var(--tet-silk)] px-3.5 py-2.5 text-body text-[var(--tet-ink)] placeholder:text-[var(--tet-ink-muted)]/70 focus:border-[var(--tet-vermilion)] focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <span className="text-caption font-semibold text-[var(--tet-ink)]">
                Lời chúc đầu năm
              </span>
              <div className="mt-2 flex flex-col gap-2">
                {TET_GREETING_PRESETS.map((preset, idx) => {
                  const isActive = idx === presetIndex;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPresetIndex(idx)}
                      className={cn(
                        "min-h-11 rounded-xl border px-3.5 py-2.5 text-left text-caption transition-colors",
                        isActive
                          ? "border-[var(--tet-gold-ink)] bg-[var(--tet-gold-soft)] font-semibold text-[var(--tet-ink)]"
                          : "border-[var(--tet-border)] bg-transparent text-[var(--tet-ink-muted)] hover:border-[var(--tet-ink-muted)] hover:text-[var(--tet-ink)]",
                      )}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--tet-border)] pt-5">
              <a
                href={CONTACT.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--tet-vermilion)] px-6 text-body font-semibold text-[var(--tet-ivory)] transition-colors hover:bg-[var(--tet-vermilion-hover)] active:scale-[0.98]"
              >
                <Sparkles className="size-4" aria-hidden="true" />
                Nhắn Zalo giữ giá iPhone {activeModel.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
