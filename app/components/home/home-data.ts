// =============================================================================
// Dữ liệu riêng cho trang chủ (app/page.tsx).
// Giá máy Lock đọc thẳng từ data/products.ts; chỉ những thông tin web chưa có
// (giá Quốc tế, liên hệ, điểm đánh giá…) mới khai báo ở đây. Mục nào có
// `placeholder: true` là số TẠM, cần Dev Pồ cung cấp số thật.
// =============================================================================

/** Một dòng trong phiếu so giá ở hero */
export interface CompareModel {
  /** slug máy Lock trong data/products.ts — giá Lock, ảnh, tình trạng lấy từ đây */
  slug: string;
  /** slug máy Quốc tế cùng đời, cùng dung lượng trong data/products.ts */
  internationalSlug: string;
  /** Nhãn ngắn trên chip */
  label: string;
}

/** Giá cả hai bên đều đọc từ data/products.ts (giá Quốc tế Dun cập nhật 21/11/2026). */
export const COMPARE_MODELS: CompareModel[] = [
  { slug: "iphone-18-pro-max-lock", internationalSlug: "iphone-18-pro-max-quoc-te", label: "18 Pro Max" },
  { slug: "iphone-17-pro-max-lock", internationalSlug: "iphone-17-pro-max-quoc-te", label: "17 Pro Max" },
  { slug: "iphone-16-pro-max-lock", internationalSlug: "iphone-16-pro-max-quoc-te", label: "16 Pro Max" },
  { slug: "iphone-14-pro-max-lock", internationalSlug: "iphone-14-pro-max-quoc-te", label: "14 Pro Max" },
];

export { CONTACT } from "@/data/contact";

/** Lời khách — Dun cung cấp 29/11/2026 */
export const REVIEW_QUOTES = [
  {
    id: "q1",
    text: "Cửa hàng nhìn trẻ trung mát mẻ, nhân viên nhiệt tình, giá máy hợp lý lắm luôn cả nhà ạ.",
    who: "Thúy Ngân",
    detail: "iPhone 16 Pro Max Lock",
  },
  {
    id: "q2",
    text: "Ở Bến Tre mua gửi nhà xe xuống nhận trong ngày, shop nhanh gọn hỗ trợ khách online nhiệt tình.",
    who: "Anh Phạm Vũ",
    detail: "Bến Tre",
  },
];

/** Toàn bộ ảnh khách trong public/feedback (giống dải ảnh trang chủ cũ) */
export const FEEDBACK_PHOTOS = [
  "IMG_7046",
  "IMG_7039",
  "IMG_7012",
  "IMG_6943",
  "IMG_6941",
  "IMG_6702",
  "IMG_6700",
  "IMG_6699",
  "IMG_6698",
  "IMG_6107",
  "IMG_6089",
  "IMG_5839",
  "IMG_5838",
  "IMG_5711",
  "IMG_3592",
  "IMG_3593",
  "IMG_3594",
  "IMG_3595",
  "IMG_3596",
  "IMG_3597",
  "IMG_3598",
  "IMG_3599",
  "IMG_3600",
  "IMG_3601",
  "IMG_3602",
  "IMG_3603",
  "IMG_3604",
  "IMG_3605",
  "IMG_3606",
  "IMG_3607",
  "IMG_3608",
  "IMG_3609",
  "IMG_2326",
  "IMG_2751",
  "IMG_2855",
  "IMG_2856",
  "IMG_2857",
  "IMG_2858",
  "IMG_2859",
  "IMG_2860",
  "IMG_2862",
  "IMG_2863",
  "IMG_2864",
  "IMG_2865",
  "IMG_2866",
  "IMG_2911",
  "IMG_2954",
  "IMG_2955",
  "IMG_2956",
  "IMG_2961",
];

export const VIDEO_PICKS = [
  {
    id: "v1",
    title: "Thông tin về iPhone Lock năm 2026",
    image: "/tiktok-videos/image1.png",
    url: "https://vt.tiktok.com/ZGduqTg8w/",
  },
  {
    id: "v2",
    title: "Giải đáp 999 câu hỏi về iPhone Lock",
    image: "/tiktok-videos/image3.png",
    url: "https://vt.tiktok.com/ZGduqE1jj/",
  },
  {
    id: "v3",
    title: "Fix lỗi iPhone Lock EID mới",
    image: "/tiktok-videos/image4.png",
    url: "https://vt.tiktok.com/ZGdasxNv2/",
  },
];

/** Các công cụ và dịch vụ hỗ trợ đang có trên web */
export const TOOLS = [
  {
    id: "tra-gop",
    group: "buy",
    title: "Tính trả góp",
    desc: "Ước tính trả trước, góp mỗi tháng và tổng tiền cho máy bạn chọn.",
    href: "/cong-cu-mua-iphone/tra-gop",
  },
  {
    id: "tu-van",
    group: "buy",
    title: "Tư vấn chọn máy",
    desc: "Trả lời 3 câu hỏi, nhận gợi ý đời iPhone hợp nhu cầu và ngân sách.",
    href: "/cong-cu-mua-iphone/tu-van-may",
  },
  {
    id: "fix",
    group: "care",
    title: "Fix lỗi iPhone Lock",
    desc: "Không dịch vụ, không nhận sim, lỗi sim ghép sau khi cập nhật iOS.",
    href: "/fix-loi",
  },
  {
    id: "mdm",
    group: "care",
    title: "Bypass MDM",
    desc: "Gỡ khoá quản lý từ xa (MDM) trên iPhone, iPad doanh nghiệp.",
    href: "/cong-cu-mua-iphone/bypass-mdm",
  },
  {
    id: "imsi",
    group: "care",
    title: "Mã IMSI nhà mạng",
    desc: "Tra mã IMSI, GID của AT&T, Verizon, Softbank… để ghép sim đúng.",
    href: "/imsi-codes",
  },
] as const;

/** Những câu khách hay nhắn nhất */
export const TOP_FAQS = [
  {
    q: "iPhone Lock có dùng được sim Việt Nam không?",
    a: "Dùng được bình thường: nghe gọi, nhắn tin, 4G/5G. Dev Pồ xử lý sim sẵn (sim ghép hoặc độ EID tuỳ máy) trước khi giao, bạn chỉ việc lắp sim.",
  },
  {
    q: "Cập nhật iOS xong bị mất sóng thì sao?",
    a: "Bên shop có sẵn cẩm nang fix lỗi làm online tại nhà luôn, Dev Pồ xử lý miễn phí trọn đời máy.",
  },
  {
    q: "Mua online có được kiểm tra máy trước không?",
    a: "Có luôn ạ, Dev Pồ gửi video máy thật trước khi chốt, và bạn kiểm tra máy khi nhận hàng. Kiểm tra trước khi thanh toán tuỳ đơn vị vận chuyển.",
  },
  {
    q: "Có trả góp không?",
    a: "Có. Trả góp 0% áp dụng qua thẻ tín dụng, phí chuyển đổi tuỳ ngân hàng. Góp qua công ty tài chính thì có lãi. Nhắn Zalo để được tính gói phù hợp.",
  },
  {
    q: "Làm sao kiểm tra máy là hàng zin?",
    a: "Ở cửa hàng, kỹ thuật kiểm tra IMEI, iCloud, MDM và tình trạng máy cùng bạn trước khi thanh toán. Mua online thì Dev Pồ gửi video kiểm tra máy thật.",
  },
];
