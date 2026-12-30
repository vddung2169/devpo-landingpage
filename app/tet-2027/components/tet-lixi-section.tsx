"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Gift,
  ShieldCheck,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";

import { CONTACT } from "@/data/contact";
import { cn } from "@/lib/utils";
import { TET_LIXI_OFFERS, type TetLixiOffer } from "../tet-data";
import styles from "../tet-2027.module.css";

const OFFER_ICONS = {
  ticket: Ticket,
  gift: Gift,
  shield: ShieldCheck,
  sparkles: Sparkles,
} as const;

let cachedSupportsDisplayTransition: boolean | undefined;

/**
 * Kiểm tra khả năng transition discrete cho display theo Modern Web Guidance
 * (animate-to-from-top-layer.md) để cung cấp fallback mượt trên Firefox/Safari.
 */
function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.CSS?.supports?.("overlay", "auto")) && canTransitionDisplay();
}

/**
 * Khối 4 (Interactive Lì Xì Lộc Xuân): Mở phong bao ưu đãi bằng thẻ <dialog closedby="any">
 * chuẩn HTML hiện đại kết hợp @starting-style và fallback đầy đủ cho Safari/Firefox.
 */
export function TetLixiSection() {
  const [selectedOffer, setSelectedOffer] = useState<TetLixiOffer | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const closeTopLayer = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((anim) => anim.finished)),
          new Promise((resolve) => setTimeout(resolve, 350)),
        ]);
      }
      dialog.removeAttribute("data-closing");
    }

    if (dialog.open) {
      dialog.close();
    }
  }, []);

  const openOffer = useCallback((offer: TetLixiOffer) => {
    setSelectedOffer(offer);
    setCopiedCode(null);
    setOpenedIds((prev) => (prev.includes(offer.id) ? prev : [...prev, offer.id]));

    requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Route Esc / cancel qua closeTopLayer để giữ hiệu ứng đóng trên Firefox/Safari
    const onCancel = (event: Event) => {
      event.preventDefault();
      void closeTopLayer();
    };

    // Fallback light-dismiss cho Safari chưa hỗ trợ HTMLDialogElement.prototype.closedBy
    const onClickBackdrop = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        void closeTopLayer();
      }
    };

    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("click", onClickBackdrop);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("click", onClickBackdrop);
    };
  }, [closeTopLayer]);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
    } catch {
      setCopiedCode(null);
    }
  };

  // Truyền thuộc tính mới closedby="any" đúng chuẩn Modern Web Guidance mà không dùng any
  const dialogExtraAttrs: Record<string, string> = { closedby: "any" };

  return (
    <section
      id="li-xi"
      aria-labelledby="lixi-heading"
      className={cn(
        "scroll-mt-20 border-b border-[var(--tet-border-dark)] bg-[var(--tet-lacquer)] py-[clamp(3.5rem,2.2rem+4vw,6rem)] text-[var(--tet-ivory)]",
        styles.deferredBand,
      )}
    >
      <div className="container-page">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="lixi-heading"
              className="text-[clamp(1.75rem,1.25rem+2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-balance"
            >
              Mở bao lì xì Xuân Đinh Mùi nhận ưu đãi đi kèm máy.
            </h2>
          </div>
          <p className="max-w-[54ch] text-lead text-[var(--tet-ivory-muted)] lg:col-span-5 text-pretty">
            Chạm vào từng phong bao để xem chi tiết ưu đãi và mã áp dụng trực tiếp khi nhắn Zalo
            hoặc ghé cửa hàng Dev Pồ tại Tân Bình.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TET_LIXI_OFFERS.map((offer) => {
            const Icon = OFFER_ICONS[offer.iconKey];
            const isOpened = openedIds.includes(offer.id);

            return (
              <button
                key={offer.id}
                type="button"
                onClick={() => openOffer(offer)}
                className={cn(
                  "group relative flex min-h-56 flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]",
                  isOpened
                    ? "border-[var(--tet-gold)] bg-[var(--tet-lacquer-elevated)]"
                    : "border-[var(--tet-gold)]/28 bg-[var(--tet-vermilion)]/92 hover:border-[var(--tet-gold)] hover:bg-[var(--tet-vermilion)]",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-[var(--tet-gold)]/40 bg-[var(--tet-lacquer-deep)]/45 text-[var(--tet-gold)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[var(--tet-ivory)]/25 px-2.5 py-1 text-[0.75rem] font-medium text-[var(--tet-ivory)]/90">
                    {isOpened ? "Đã xem" : "Mở bao"}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="text-h3 font-bold text-[var(--tet-ivory)]">
                    {offer.envelopeTitle}
                  </h3>
                  <p className="mt-1.5 text-caption text-[var(--tet-ivory)]/85">
                    {offer.shortHint}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> trên top-layer với closedby="any" + @starting-style */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lixi-dialog-title"
        className={styles.lixiDialog}
        {...dialogExtraAttrs}
      >
        {selectedOffer && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tet-gold)]/40 bg-[var(--tet-gold)]/12 px-3 py-1 text-caption font-semibold text-[var(--tet-gold)]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {selectedOffer.envelopeTitle}
              </span>
              <button
                type="button"
                onClick={() => void closeTopLayer()}
                aria-label="Đóng hộp thoại lì xì"
                className="flex size-10 items-center justify-center rounded-full border border-[var(--tet-border-dark)] text-[var(--tet-ivory)] transition-colors hover:bg-[var(--tet-lacquer-elevated)]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="lixi-dialog-title"
              className="mt-5 text-h2 font-bold leading-tight text-[var(--tet-ivory)] text-balance"
            >
              {selectedOffer.rewardTitle}
            </h3>

            <p className="mt-3 text-body leading-relaxed text-[var(--tet-ivory-muted)]">
              {selectedOffer.rewardDetail}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--tet-gold)]/35 bg-[var(--tet-lacquer-deep)] px-4 py-3.5">
              <div>
                <p className="text-[0.75rem] text-[var(--tet-ivory-muted)]">Mã ưu đãi Tết 2027</p>
                <p className="font-mono text-h4 font-bold tracking-wider text-[var(--tet-gold)]">
                  {selectedOffer.promoCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyCode(selectedOffer.promoCode)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--tet-border-dark)] bg-[var(--tet-lacquer-elevated)] px-4 text-caption font-semibold text-[var(--tet-ivory)] transition-colors hover:border-[var(--tet-gold)]"
              >
                {copiedCode === selectedOffer.promoCode ? (
                  <>
                    <Check className="size-4 text-[var(--tet-gold)]" aria-hidden="true" />
                    Đã chép mã
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    Chép mã
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 text-caption text-[var(--tet-ivory-muted)]">
              {selectedOffer.conditionNote}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONTACT.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--tet-gold)] px-6 text-body font-semibold text-[var(--tet-lacquer-deep)] transition-opacity hover:opacity-90"
              >
                Nhắn Zalo áp mã ngay
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => void closeTopLayer()}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--tet-border-dark)] px-5 text-body font-medium text-[var(--tet-ivory)] transition-colors hover:bg-[var(--tet-lacquer-elevated)]"
              >
                Xem bao khác
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
