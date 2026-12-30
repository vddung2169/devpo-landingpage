import type { Metadata } from "next";

import { TetLixiSection } from "./components/tet-lixi-section";
import { TetParallaxHero } from "./components/tet-parallax-hero";
import { TetProductBento } from "./components/tet-product-bento";
import { TetRemotionStage } from "./components/tet-remotion-stage";
import { TetScheduleAndFinale } from "./components/tet-schedule-and-finale";
import { buildTetCompareModels, buildTetShowcaseProducts } from "./tet-data";
import styles from "./tet-2027.module.css";

export const metadata: Metadata = {
  title: "Đón Tết Đinh Mùi 2027 - Lên đời iPhone, iPad & Lì xì đầu xuân",
  description:
    "Không gian đón Tết Nguyên Đán Đinh Mùi 2027 tại Dev Pồ TP.HCM: xem trước thiệp xuân Remotion, chọn iPhone Lock, Quốc tế, iPad sẵn kho và mở bao lì xì ưu đãi trước Giao thừa.",
  alternates: { canonical: "/tet-2027" },
  openGraph: {
    title: "Dev Pồ - Đón Tết Đinh Mùi 2027",
    description:
      "Lên đời iPhone Lock, Quốc tế và iPad đón Xuân Đinh Mùi 2027 tại Tân Bình, TP.HCM. Kiểm tra máy trực tiếp, lì xì ưu đãi đến 300.000đ.",
    url: "/tet-2027",
    type: "website",
    images: [
      {
        url: "/tet-2027/hero-scene.webp",
        width: 1344,
        height: 756,
        alt: "Dev Pồ đón Tết Đinh Mùi 2027",
      },
    ],
  },
};

/**
 * Trang đón Tết Đinh Mùi 2027 cho devpo.vn.
 * Tổ hợp 6 nhịp bố cục luân phiên (Variance Mandate):
 * 1. Bìa parallax 2.5D 3 lớp + đồng hồ Giao thừa (tự cuộn xuống khối sản phẩm sau 2 giây)
 * 2. Lưới Bento chọn 5 máy sẵn kho từ data/products.ts
 * 3. Chia cột bất đối xứng 7/5 với trình phát Remotion Player tương tác
 * 4. Mở bao lì xì Lộc Xuân bằng thẻ <dialog closedby="any"> chuẩn Modern Web
 * 5. Danh sách lịch phục vụ & gửi hàng Tết minh bạch
 * 6. Khung kết toàn màn hình đón năm mới Đinh Mùi 2027
 */
export default function Tet2027Page() {
  const compareModels = buildTetCompareModels();
  const showcaseProducts = buildTetShowcaseProducts();

  return (
    <div className={styles.tetRoot}>
      <TetParallaxHero />
      <TetProductBento products={showcaseProducts} />
      <TetRemotionStage models={compareModels} />
      <TetLixiSection />
      <TetScheduleAndFinale />
    </div>
  );
}
