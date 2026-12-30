"use client";

import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import type { TetReelProps } from "../tet-data";

const PETAL_SEEDS = [
  { id: "p1", x: 110, yStart: -40, size: 18, speed: 1.05, drift: 36, rot: 40 },
  { id: "p2", x: 290, yStart: -110, size: 14, speed: 0.85, drift: -28, rot: -55 },
  { id: "p3", x: 520, yStart: -60, size: 16, speed: 1.15, drift: 24, rot: 70 },
  { id: "p4", x: 760, yStart: -140, size: 13, speed: 0.92, drift: -32, rot: -35 },
  { id: "p5", x: 980, yStart: -80, size: 19, speed: 1.08, drift: 30, rot: 50 },
  { id: "p6", x: 1150, yStart: -120, size: 15, speed: 0.96, drift: -22, rot: -60 },
  { id: "p7", x: 410, yStart: -220, size: 12, speed: 1.2, drift: 20, rot: 85 },
  { id: "p8", x: 890, yStart: -200, size: 15, speed: 1.0, drift: -26, rot: 45 },
] as const;

function formatVndDot(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;
}

/**
 * Cánh hoa mai vàng rơi chậm, điều khiển hoàn toàn theo frame Remotion
 * (không dùng CSS animation để luôn đồng bộ chính xác với timeline).
 */
function MaiPetalLayer() {
  const frame = useCurrentFrame();
  const { durationInFrames, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {PETAL_SEEDS.map((petal) => {
        const progress = ((frame * petal.speed) % durationInFrames) / durationInFrames;
        const y = petal.yStart + progress * (height + 240);
        const xOffset = Math.sin(progress * Math.PI * 3) * petal.drift;
        const rotation = petal.rot + progress * 220;

        return (
          <svg
            key={petal.id}
            width={petal.size * 2}
            height={petal.size * 2}
            viewBox="0 0 32 32"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: petal.x,
              top: 0,
              translate: `${xOffset}px ${y}px`,
              rotate: `${rotation}deg`,
              opacity: interpolate(progress, [0, 0.12, 0.85, 1], [0, 0.72, 0.65, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <g fill="#f0c869">
              <circle cx="16" cy="8" r="5" />
              <circle cx="23.5" cy="13.5" r="5" />
              <circle cx="20.6" cy="22.5" r="5" />
              <circle cx="11.4" cy="22.5" r="5" />
              <circle cx="8.5" cy="13.5" r="5" />
              <circle cx="16" cy="16" r="3" fill="#c73728" />
            </g>
          </svg>
        );
      })}
    </AbsoluteFill>
  );
}

/**
 * Khung sơn mài viền đồng mảnh cố định của thiệp video Tết 2027.
 */
function LacquerFrameOverlay() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const borderOpacity = interpolate(frame, [0, Math.round(0.6 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill style={{ padding: 28, pointerEvents: "none", opacity: borderOpacity }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          border: "1px solid rgba(240, 200, 105, 0.28)",
          borderRadius: 20,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 24,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "rgba(246, 237, 224, 0.78)",
          }}
        >
          DEV PỒ · TÂN BÌNH, TP.HCM
        </div>
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 24,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#f0c869",
          }}
        >
          ĐINH MÙI 2027
        </div>
      </div>
    </AbsoluteFill>
  );
}

/**
 * Nhịp 1: Lời chúc mở màn cá nhân hóa theo tên người nhận.
 */
function OpeningGreetingBeat({
  recipientName,
  greetingLine,
}: {
  recipientName: string;
  greetingLine: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 130, mass: 0.9 },
  });

  const cleanName = recipientName.trim() || "Bạn thân mến";

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 110px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          opacity: interpolate(frame, [0, Math.round(0.45 * fps)], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(enter, [0, 1], [32, 0])}px`,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: "#f0c869",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          Chúc mừng năm mới 2027
        </div>
        <div
          style={{
            fontSize: 78,
            lineHeight: 1.04,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#faf4ea",
          }}
        >
          Xuân Đinh Mùi, {cleanName}
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 28,
            lineHeight: 1.45,
            color: "rgba(250, 244, 234, 0.84)",
            maxWidth: 820,
            marginInline: "auto",
          }}
        >
          {greetingLine}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/**
 * Nhịp 2: Trình diễn máy thật từ devpo.vn với con số giữ lại chạy mượt theo frame.
 */
function DeviceSavingsBeat({
  modelLabel,
  modelImage,
  lockPrice,
  internationalPrice,
  specLine,
}: {
  modelLabel: string;
  modelImage: string;
  lockPrice: number;
  internationalPrice: number;
  specLine: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 120 },
  });

  const countProgress = interpolate(frame, [Math.round(0.35 * fps), Math.round(1.6 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const savings = Math.max(0, internationalPrice - lockPrice);
  const displayedSavings = savings * countProgress;
  const displayedLock = internationalPrice - displayedSavings;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 64,
        padding: "0 92px",
      }}
    >
      <div
        style={{
          width: 340,
          height: 340,
          borderRadius: 28,
          backgroundColor: "#f7f1e7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.38)",
          scale: interpolate(cardSpring, [0, 1], [0.9, 1]),
          opacity: interpolate(frame, [0, Math.round(0.3 * fps)], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Img
          src={modelImage}
          alt={`iPhone ${modelLabel}`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      <div
        style={{
          flex: 1,
          opacity: interpolate(frame, [Math.round(0.15 * fps), Math.round(0.55 * fps)], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `${interpolate(cardSpring, [0, 1], [28, 0])}px 0px`,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 600, color: "#f0c869", letterSpacing: "0.06em" }}>
          LÊN ĐỜI ĐÓN TẾT TẠI DEV PỒ
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#faf4ea",
          }}
        >
          iPhone {modelLabel} Lock
        </div>
        <div style={{ marginTop: 10, fontSize: 20, color: "rgba(250, 244, 234, 0.72)" }}>
          {specLine}
        </div>

        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "baseline",
            gap: 24,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span
            style={{
              fontSize: 44,
              fontWeight: 700,
              color: "#f0c869",
            }}
          >
            {formatVndDot(displayedLock)}
          </span>
          <span
            style={{
              fontSize: 24,
              color: "rgba(250, 244, 234, 0.56)",
              textDecoration: "line-through",
            }}
          >
            {formatVndDot(internationalPrice)}
          </span>
        </div>

        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            padding: "12px 22px",
            borderRadius: 12,
            backgroundColor: "rgba(181, 46, 36, 0.92)",
            border: "1px solid rgba(240, 200, 105, 0.4)",
            fontSize: 22,
            fontWeight: 600,
            color: "#faf4ea",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          Giữ lại {formatVndDot(displayedSavings)} du xuân
        </div>
      </div>
    </AbsoluteFill>
  );
}

/**
 * Nhịp 3: Khép lại bằng cam kết kiểm tra máy cùng khách và địa chỉ devpo.vn.
 */
function ClosingSignoffBeat() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 125 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 120px",
      }}
    >
      <div
        style={{
          opacity: interpolate(frame, [0, Math.round(0.35 * fps)], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(reveal, [0, 1], [0.95, 1]),
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: "#faf4ea",
          }}
        >
          Kiểm tra máy cùng bạn trước khi giao.
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 24,
            color: "#f0c869",
            fontWeight: 600,
          }}
        >
          devpo.vn · 3/39A Bình Giã, Tân Bình · 0909 097 177
        </div>
      </div>
    </AbsoluteFill>
  );
}

/**
 * Composition Remotion chính cho giao diện đón Tết Đinh Mùi 2027 tại Dev Pồ.
 * Chạy 3 nhịp nối tiếp trong 8 giây (240 frames ở 30fps).
 */
export function Tet2027Reel(props: TetReelProps) {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 85% 85% at 70% 25%, #4b1514 0%, #2b0c0c 52%, #190707 100%)",
        fontFamily: "var(--font-be-vietnam), system-ui, sans-serif",
      }}
    >
      <MaiPetalLayer />
      <LacquerFrameOverlay />

      <Sequence from={0} durationInFrames={Math.round(2.8 * fps)}>
        <OpeningGreetingBeat
          recipientName={props.recipientName}
          greetingLine={props.greetingLine}
        />
      </Sequence>

      <Sequence from={Math.round(2.8 * fps)} durationInFrames={Math.round(3.4 * fps)}>
        <DeviceSavingsBeat
          modelLabel={props.modelLabel}
          modelImage={props.modelImage}
          lockPrice={props.lockPrice}
          internationalPrice={props.internationalPrice}
          specLine={props.specLine}
        />
      </Sequence>

      <Sequence from={Math.round(6.2 * fps)} durationInFrames={Math.round(1.8 * fps)}>
        <ClosingSignoffBeat />
      </Sequence>
    </AbsoluteFill>
  );
}
