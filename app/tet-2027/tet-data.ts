import { z } from "zod";

import { CONTACT } from "@/data/contact";
import { getProductBySlug, priceToNumber } from "@/data/products";

/** Thời điểm Giao thừa Tết Nguyên Đán Đinh Mùi 2027 (Mùng 1 là Thứ Bảy, 06/02/2027). */
export const TET_2027_TARGET_ISO = "2027-02-06T00:00:00+07:00";

/** Schema Zod cho dữ liệu truyền vào video Remotion (đảm bảo an toàn kiểu khi tùy biến). */
export const tetReelPropsSchema = z.object({
  recipientName: z.string().max(40),
  greetingLine: z.string().max(90),
  modelLabel: z.string().max(40),
  modelImage: z.string().min(1),
  lockPrice: z.number().nonnegative(),
  internationalPrice: z.number().nonnegative(),
  specLine: z.string().max(80),
});

export type TetReelProps = z.infer<typeof tetReelPropsSchema>;

/** Một mẫu iPhone tiêu biểu dùng cho trình chiếu Remotion và so sánh giá Tết. */
export interface TetCompareModel {
  slug: string;
  label: string;
  image: string;
  lockPrice: number;
  internationalPrice: number;
  spec: string;
}

/** Một mẫu sản phẩm trưng bày trong lưới Bento chọn máy du Xuân. */
export interface TetShowcaseProduct {
  slug: string;
  name: string;
  categoryLabel: string;
  image: string;
  priceFrom: string;
  priceNumber: number;
  savingsLabel?: string;
  specLine: string;
  highlightNote: string;
  featured?: boolean;
}

/** Một phong bao lì xì ưu đãi Tết 2027 tại Dev Pồ. */
export interface TetLixiOffer {
  id: string;
  envelopeTitle: string;
  shortHint: string;
  rewardTitle: string;
  rewardDetail: string;
  conditionNote: string;
  promoCode: string;
  zaloMessage: string;
  iconKey: "ticket" | "gift" | "shield" | "sparkles";
}

/** Một mốc lịch phục vụ & giao máy dịp Tết Đinh Mùi 2027. */
export interface TetScheduleRow {
  id: string;
  period: string;
  title: string;
  detail: string;
}

const COMPARE_PAIR_SLUGS = [
  {
    slug: "iphone-18-pro-max-lock",
    internationalSlug: "iphone-18-pro-max-quoc-te",
    label: "18 Pro Max",
  },
  {
    slug: "iphone-17-pro-max-lock",
    internationalSlug: "iphone-17-pro-max-quoc-te",
    label: "17 Pro Max",
  },
  {
    slug: "iphone-16-pro-max-lock",
    internationalSlug: "iphone-16-pro-max-quoc-te",
    label: "16 Pro Max",
  },
  {
    slug: "iphone-14-pro-max-lock",
    internationalSlug: "iphone-14-pro-max-quoc-te",
    label: "14 Pro Max",
  },
] as const;

/** Lời chúc mẫu để khách thử tạo thiệp video Xuân Đinh Mùi 2027 ngay trên trình phát Remotion. */
export const TET_GREETING_PRESETS = [
  {
    id: "an-khang",
    label: "An khang & đổi máy mới",
    line: "An khang thịnh vượng, lên đời iPhone mượt cả năm Đinh Mùi.",
  },
  {
    id: "phat-tai",
    label: "Khai xuân rước lộc",
    line: "Khai xuân rực rỡ, giữ lại tiền triệu du xuân cùng gia đình.",
  },
  {
    id: "binh-an",
    label: "Bình an vạn sự",
    line: "Chúc năm mới Đinh Mùi vạn sự hanh thông, lưu trọn từng khoảnh khắc đẹp.",
  },
] as const;

/** Các bao lì xì ưu đãi dịp Tết 2027 tại Dev Pồ (áp dụng thực tế khi nhắn Zalo / tới shop). */
export const TET_LIXI_OFFERS: TetLixiOffer[] = [
  {
    id: "lixi-giam-300k",
    envelopeTitle: "Lộc Đinh Mùi",
    shortHint: "Trừ thẳng vào hóa đơn máy",
    rewardTitle: "Lì xì trực tiếp 300.000đ cho dòng Pro Max",
    rewardDetail:
      "Áp dụng khi chốt iPhone 16 Pro Max, 17 Pro Max hoặc 18 Pro Max (Lock hoặc Quốc tế) tại cửa hàng Tân Bình hoặc đặt ship tỉnh trước Tết.",
    conditionNote: "Hiệu lực đến hết ngày 28 tháng Chạp năm Bính Ngọ (04/02/2027).",
    promoCode: "DEVPOXUAN300",
    zaloMessage: "Chào Dev Pồ, mình mở bao lì xì mã DEVPOXUAN300 giảm 300k dịp Tết 2027, tư vấn giúp mình nhé.",
    iconKey: "ticket",
  },
  {
    id: "lixi-phu-kien",
    envelopeTitle: "Lộc Du Xuân",
    shortHint: "Trọn bộ phụ kiện bảo vệ máy",
    rewardTitle: "Tặng combo cường lực, ốp lưng và củ sạc nhanh",
    rewardDetail:
      "Nhận máy là dùng đi chụp ảnh đường hoa ngay. Dev Pồ dán sẵn cường lực full màn, tặng ốp chống sốc và hỗ trợ chuyển toàn bộ dữ liệu từ máy cũ.",
    conditionNote: "Áp dụng cho mọi đơn iPhone Lock, Quốc tế và iPad trong mùa Tết 2027.",
    promoCode: "COMBOXUAN27",
    zaloMessage: "Chào Dev Pồ, mình nhận mã COMBOXUAN27 tặng bộ phụ kiện Tết, shop báo giá giúp mình nhé.",
    iconKey: "gift",
  },
  {
    id: "lixi-sim-ghep",
    envelopeTitle: "Lộc Thông Sóng",
    shortHint: "An tâm di chuyển xuyên Tết",
    rewardTitle: "Cài sẵn EID và hỗ trợ fix sim ghép xuyên Tết",
    rewardDetail:
      "Kỹ thuật xử lý sẵn sim ghép hoặc độ EID ổn định trước khi giao. Cần hỗ trợ cập nhật iOS hay đổi sim dịp đầu năm, nhắn Zalo là có người trực xử lý miễn phí trọn đời.",
    conditionNote: "Áp dụng miễn phí trọn đời cho toàn bộ iPhone Lock bán ra tại Dev Pồ.",
    promoCode: "SIMTET2027",
    zaloMessage: "Chào Dev Pồ, mình muốn hỏi mua iPhone Lock dịp Tết 2027 kèm gói cài sẵn EID và hỗ trợ xuyên Tết.",
    iconKey: "shield",
  },
  {
    id: "lixi-tra-gop",
    envelopeTitle: "Lộc Nhẹ Ví",
    shortHint: "Giữ tiền mặt chi tiêu cuối năm",
    rewardTitle: "Trả góp 0% qua thẻ tín dụng, lấy máy trong 15 phút",
    rewardDetail:
      "Chia nhỏ khoản thanh toán qua thẻ tín dụng để giữ ngân sách sắm Tết cho gia đình. Shop tính rõ khoản góp mỗi tháng trước khi bạn quyết định.",
    conditionNote: "Phí chuyển đổi tùy ngân hàng phát hành thẻ. Có hỗ trợ hồ sơ góp trực tiếp.",
    promoCode: "GOPXUAN0",
    zaloMessage: "Chào Dev Pồ, mình muốn tính gói trả góp 0% dịp Tết 2027 (mã GOPXUAN0).",
    iconKey: "sparkles",
  },
];

/** Lịch hoạt động và mốc gửi hàng Tết Đinh Mùi 2027 của Dev Pồ tại TP.HCM. */
export const TET_SCHEDULE_ROWS: TetScheduleRow[] = [
  {
    id: "ship-tinh",
    period: "Trước 26 tháng Chạp (02/02/2027)",
    title: "Chốt đơn gửi nhà xe và chuyển phát về tỉnh",
    detail:
      "Quay video kiểm tra IMEI, pin, ngoại hình từng máy trước khi đóng gói. Hỗ trợ gửi nhà xe đi miền Tây, miền Đông nhận trong ngày.",
  },
  {
    id: "cua-hang",
    period: "Đến hết 28 tháng Chạp (04/02/2027)",
    title: "Mở cửa xem máy trực tiếp tại Tân Bình",
    detail: `Đón khách ${CONTACT.hours.replace(/[–—]/g, "-")} tại ${CONTACT.address}. Kiểm tra máy, chuyển dữ liệu và dán cường lực tại chỗ.`,
  },
  {
    id: "ho-tro-tet",
    period: "Mùng 1 đến Mùng 5 Tết (06/02 - 10/02/2027)",
    title: "Trực Zalo hỗ trợ kỹ thuật và hẹn lịch khai xuân",
    detail:
      "Cửa hàng nghỉ Tết cùng gia đình, vẫn trực Zalo hỗ trợ khách cần fix lỗi sim ghép online hoặc giữ máy khai xuân.",
  },
  {
    id: "khai-xuan",
    period: "Mùng 6 Tết (11/02/2027)",
    title: "Khai xuân mở cửa trở lại",
    detail:
      "Phục vụ bình thường từ 9:00 sáng với chương trình lì xì đầu năm cho những vị khách ghé shop đầu tiên.",
  },
];

/**
 * Xây dựng danh sách 4 cặp máy Lock / Quốc tế thật từ data/products.ts
 * để truyền vào trình phát Remotion và bảng chọn máy.
 */
export function buildTetCompareModels(): TetCompareModel[] {
  return COMPARE_PAIR_SLUGS.flatMap((pair) => {
    const lockProduct = getProductBySlug(pair.slug);
    const intlProduct = getProductBySlug(pair.internationalSlug);
    if (!lockProduct || !intlProduct) return [];

    const lockPrice = priceToNumber(lockProduct.priceFrom);
    const internationalPrice = priceToNumber(intlProduct.priceFrom);
    if (!lockPrice || internationalPrice <= lockPrice) return [];

    return [
      {
        slug: lockProduct.slug,
        label: pair.label,
        image: lockProduct.image,
        lockPrice,
        internationalPrice,
        spec: `${lockProduct.storage} · ${lockProduct.battery} · ${lockProduct.condition}`,
      },
    ];
  });
}

/**
 * Xây dựng danh sách 5 máy nổi bật cho lưới Bento Tết 2027 từ nguồn dữ liệu thật.
 */
export function buildTetShowcaseProducts(): TetShowcaseProduct[] {
  const picks: {
    slug: string;
    compareIntlSlug?: string;
    categoryLabel: string;
    highlightNote: string;
    featured?: boolean;
  }[] = [
    {
      slug: "iphone-18-pro-max-lock",
      compareIntlSlug: "iphone-18-pro-max-quoc-te",
      categoryLabel: "iPhone Lock flagship",
      highlightNote: "Đời mới nhất chụp pháo hoa đêm Giao thừa, giữ lại hơn 11 triệu so với bản Quốc tế.",
      featured: true,
    },
    {
      slug: "iphone-17-pro-max-lock",
      compareIntlSlug: "iphone-17-pro-max-quoc-te",
      categoryLabel: "iPhone Lock bán chạy",
      highlightNote: "Cân bằng giữa camera zoom xa, pin bền cả ngày đi chúc Tết và mức giá dễ tiếp cận.",
    },
    {
      slug: "iphone-16-pro-max-lock",
      compareIntlSlug: "iphone-16-pro-max-quoc-te",
      categoryLabel: "iPhone Lock dễ lên đời",
      highlightNote: "Khung titan nhẹ tay, quay phim 4K mượt mà cho những chuyến du xuân đầu năm.",
    },
    {
      slug: "iphone-17-pro-max-quoc-te",
      categoryLabel: "iPhone Quốc tế",
      highlightNote: "Lắp sim dùng ngay không cần sim ghép, phù hợp khách hay đi công tác nước ngoài.",
    },
    {
      slug: "ipad-air-5",
      categoryLabel: "iPad cho gia đình",
      highlightNote: "Chip M1 gọn nhẹ, hợp làm quà biếu Tết cho người thân đọc báo, xem phim và học tập.",
    },
  ];

  return picks.flatMap((pick) => {
    const product = getProductBySlug(pick.slug);
    if (!product) return [];

    const priceNumber = priceToNumber(product.priceFrom);
    let savingsLabel: string | undefined;

    if (pick.compareIntlSlug) {
      const intl = getProductBySlug(pick.compareIntlSlug);
      const intlPrice = intl ? priceToNumber(intl.priceFrom) : 0;
      if (intlPrice > priceNumber && priceNumber > 0) {
        const diffMillions = ((intlPrice - priceNumber) / 1_000_000).toFixed(1).replace(/\.0$/, "");
        savingsLabel = `Tiết kiệm ${diffMillions} triệu`;
      }
    }

    return [
      {
        slug: product.slug,
        name: product.name,
        categoryLabel: pick.categoryLabel,
        image: product.image,
        priceFrom: product.priceFrom,
        priceNumber,
        savingsLabel,
        specLine: `${product.storage} · ${product.battery}`,
        highlightNote: pick.highlightNote,
        featured: pick.featured,
      },
    ];
  });
}

/**
 * Tạo liên kết Zalo cửa hàng (giữ đúng đường dẫn chính thức của Dev Pồ).
 */
export function getTetZaloHref(): string {
  return CONTACT.zalo;
}
