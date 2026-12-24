// Dữ liệu & công thức tính trả góp cho công cụ tham khảo tại /cong-cu-mua-iphone#tra-gop.
// Tách khỏi UI để dễ cập nhật lãi suất/ưu đãi khi chính sách đối tác thay đổi.
//
// LƯU Ý: Toàn bộ con số ở đây chỉ mang tính THAM KHẢO. Số tiền thực tế tùy chính
// sách từng đối tác/ngân hàng tại thời điểm mua.

/** Các tab trong công cụ trả góp. */
export type TraGopMethod = "hd-mirae" | "home-credit" | "icloud" | "the-tin-dung" | "spaylater";

/** Toàn bộ hình thức thanh toán / trả góp Dev Pồ đang hỗ trợ (Dun cập nhật 29/11/2026). */
export interface PaymentMethodInfo {
  id: string;
  /** Tab tương ứng trong công cụ (bấm thẻ để mở) */
  tab: TraGopMethod;
  title: string;
  /** Nhãn ngắn: điều kiện, độ tuổi... */
  tags: string[];
  points: string[];
}

export const PAYMENT_METHODS: PaymentMethodInfo[] = [
  {
    id: "quet-the",
    tab: "the-tin-dung",
    title: "Quẹt thẻ tín dụng",
    tags: ["Chuyển đổi trả góp", "Quẹt online", "Apple Pay"],
    points: [
      "Quẹt thẻ tại cửa hàng hoặc thanh toán online, có nhận Apple Pay.",
      "Hỗ trợ chuyển đổi trả góp qua thẻ, kỳ hạn phổ biến 3/6/9/12 tháng.",
    ],
  },
  {
    id: "hd-mirae",
    tab: "hd-mirae",
    title: "Công ty tài chính HD Saison, Mirae",
    tags: ["Từ đủ 18 tuổi", "Trả trước từ 20%"],
    points: ["Lên hồ sơ ngay tại cửa hàng.", "Kỳ hạn 6/9/12/15/18 tháng, góp đều hàng tháng."],
  },
  {
    id: "home-credit",
    tab: "home-credit",
    title: "Công ty tài chính Home Credit",
    tags: ["Nam, nữ từ đủ 18 tuổi", "Lãi từ 0.89%/tháng", "Hỗ trợ online"],
    points: [
      "Lãi suất ưu đãi 0.89% / 0.99% / 1.29% tuỳ giá trị máy, thấp nhất trong các công ty tài chính hiện nay.",
      "Làm hồ sơ tại cửa hàng hoặc online, không cần đến shop.",
    ],
  },
  {
    id: "tpbank",
    tab: "the-tin-dung",
    title: "Làm thẻ tín dụng TPBank",
    tags: ["Từ đủ 21 tuổi", "0% lãi + phí thấp"],
    points: [
      "Chưa có thẻ tín dụng? Dev Pồ hỗ trợ mở thẻ TPBank rồi trả góp qua thẻ.",
      "Chuyển đổi 0% lãi, phí cố định thấp, kỳ hạn 3/6/9/12 tháng.",
    ],
  },
  {
    id: "icloud",
    tab: "icloud",
    title: "Trả góp qua iCloud / MDM",
    tags: ["Chỉ áp dụng iPhone"],
    points: ["Điều kiện, chi phí và tổng tiền phải trả: nhắn Zalo để được báo trước khi chốt."],
  },
  {
    id: "spaylater",
    tab: "spaylater",
    title: "Ví trả sau Shopee SPayLater",
    tags: ["Dùng hạn mức Shopee"],
    points: [
      "Thanh toán bằng ví trả sau SPayLater trên Shopee.",
      "Hạn mức, kỳ hạn và phí theo tài khoản Shopee của bạn.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* 1. HD Saison / Mirae Asset                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Bảng góp/tháng tham chiếu của HD Saison / Mirae Asset (tính theo dư nợ giảm
 * dần). Giá trị `monthlyPerMillion` = số tiền góp mỗi tháng cho MỖI 1.000.000đ
 * khoản vay, theo từng kỳ hạn.
 *
 * Vì góp/tháng tỉ lệ tuyến tính với khoản vay nên chỉ cần lưu hệ số theo triệu:
 *   Góp/tháng = (Khoản vay / 1.000.000) × monthlyPerMillion
 * Kỳ hạn càng dài → góp/tháng càng thấp nhưng TỔNG góp (đã gồm lãi) càng cao.
 */
export const hdSaisonMiraeTerms: { months: number; monthlyPerMillion: number }[] = [
  { months: 6, monthlyPerMillion: 203_904 },
  { months: 9, monthlyPerMillion: 143_915 },
  { months: 12, monthlyPerMillion: 114_135 },
  { months: 15, monthlyPerMillion: 96_437 },
  { months: 18, monthlyPerMillion: 84_778 },
];

/** Mức trả trước tối thiểu khi góp qua HD Saison / Mirae Asset. */
export const HD_MIRAE_MIN_DOWN_PAYMENT = 0.2;

/** Kết quả tính trả góp cho một kỳ hạn. */
export interface TraGopResult {
  /** Tiền lãi ước tính trên toàn kỳ hạn. */
  interest: number;
  /** Tổng tiền phải trả = khoản vay + tiền lãi. */
  total: number;
  /** Số tiền trả mỗi tháng (tổng / số tháng). */
  monthly: number;
}

/**
 * Tính trả góp qua HD Saison / Mirae Asset theo bảng góp/tháng (dư nợ giảm dần).
 *   Góp/tháng = (Khoản vay / 1.000.000) × monthlyPerMillion theo kỳ hạn
 *   Tổng góp  = Góp/tháng × Số tháng
 *   Tiền lãi  = Tổng góp − Khoản vay
 */
export function calcHdSaisonMirae(loanAmount: number, months: number): TraGopResult {
  const found = hdSaisonMiraeTerms.find((t) => t.months === months);
  const monthly = found
    ? Math.round((loanAmount / 1_000_000) * found.monthlyPerMillion)
    : 0;
  const total = monthly * months;
  const interest = Math.max(0, total - loanAmount);
  return { interest, total, monthly };
}

/* -------------------------------------------------------------------------- */
/* 1b. Home Credit                                                              */
/* -------------------------------------------------------------------------- */

/** Các mức lãi ưu đãi Home Credit (%/tháng), tuỳ giá trị máy. */
export const HOME_CREDIT_RATES: number[] = [0.0089, 0.0099, 0.0129];

/**
 * Ngưỡng giá máy cho từng mức lãi. CHƯA CÓ SỐ từ chủ shop: khi có, điền dạng
 *   [{ maxPrice: X, rate: 0.0129 }, { maxPrice: Y, rate: 0.0099 }, { maxPrice: Infinity, rate: 0.0089 }]
 * Khi mảng rỗng, bộ tính cho khách tự chọn mức lãi.
 */
export const HOME_CREDIT_RATE_TIERS: { maxPrice: number; rate: number }[] = [];

/** Tự chọn mức lãi theo giá máy; trả về null nếu chưa cấu hình ngưỡng. */
export function homeCreditRateFor(price: number): number | null {
  const tier = HOME_CREDIT_RATE_TIERS.find((t) => price <= t.maxPrice);
  return tier ? tier.rate : null;
}

// TẠM THỜI (chờ chủ shop xác nhận): kỳ hạn & trả trước tối thiểu lấy như HD/Mirae.
export const homeCreditTerms: number[] = [6, 9, 12, 15, 18];
export const HOME_CREDIT_MIN_DOWN_PAYMENT = 0.2;

/**
 * Tính trả góp Home Credit theo lãi phẳng (trên số tiền vay ban đầu).
 *   Tiền lãi  = Khoản vay × lãi/tháng × Số tháng
 *   Tổng góp  = Khoản vay + Tiền lãi
 */
export function calcHomeCredit(loanAmount: number, months: number, rate: number): TraGopResult {
  const interest = Math.round(loanAmount * rate * months);
  const total = loanAmount + interest;
  const monthly = months > 0 ? Math.round(total / months) : 0;
  return { interest, total, monthly };
}

/** Hiển thị lãi suất dạng "0.89%". */
export const formatRate = (rate: number) => `${(rate * 100).toFixed(2)}%`;

/* -------------------------------------------------------------------------- */
/* 2. Trả góp qua iCloud                                                        */
/* -------------------------------------------------------------------------- */

/** Câu hiển thị công khai cho hình thức iCloud / MDM: không đăng mức lãi lên web. */
export const ICLOUD_CONTACT_NOTE =
  "Hình thức này chỉ áp dụng cho iPhone. Nhắn Zalo để Dev Pồ báo điều kiện, chi phí và tổng tiền phải trả trước khi bạn quyết định.";

/** Lãi suất iCloud: 8%/tháng trên nợ gốc. CHỈ dùng ở trang nội bộ (/noi-bo/tra-gop). */
export const ICLOUD_MONTHLY_RATE = 0.08;

/** Mức trả trước tối thiểu khi góp qua iCloud. */
export const ICLOUD_MIN_DOWN_PAYMENT = 0.5;

/** Các kỳ hạn iCloud cho phép chọn: 1–6 tháng. */
export const icloudTerms: number[] = [1, 2, 3, 4, 5, 6];

/**
 * Tính trả góp qua iCloud (8%/tháng trên nợ gốc).
 *   Lãi/tháng = Khoản vay × 8%
 *   Tổng lãi  = Lãi/tháng × Số tháng
 *   Tổng tiền = Khoản vay + Tổng lãi
 */
export function calcICloud(loanAmount: number, months: number): TraGopResult {
  const monthlyInterest = Math.round(loanAmount * ICLOUD_MONTHLY_RATE);
  const interest = monthlyInterest * months;
  const total = loanAmount + interest;
  const monthly = months > 0 ? Math.round(total / months) : 0;
  return { interest, total, monthly };
}

/* -------------------------------------------------------------------------- */
/* 3. Trả góp qua thẻ tín dụng ngân hàng (bảng tham khảo tĩnh)                  */
/* -------------------------------------------------------------------------- */

export interface BankCreditCardOption {
  bank: string;
  model: string;
  fee: string;
  term: string;
}

/**
 * Bảng tham khảo tĩnh — chỉ để khách xem qua, KHÔNG tính toán theo khoản vay
 * cụ thể. Ưu đãi thay đổi theo thời gian & chính sách từng ngân hàng/đối tác.
 */
export const bankCreditCardOptions: BankCreditCardOption[] = [
  {
    bank: "Sacombank",
    model: "0% lãi + phí chuyển đổi",
    fee: "~1.99% (3 tháng), tăng dần theo kỳ hạn",
    term: "3–24 tháng",
  },
  {
    bank: "Techcombank",
    model: "0% lãi + phí chuyển đổi",
    fee: "~1.1%/tháng × số tháng",
    term: "3–12 (48 ở vài đối tác)",
  },
  {
    bank: "ACB",
    model: "0% lãi + phí chuyển đổi",
    fee: "3th: 0% / 6th: 3.99% / 9th: 5.99% / 12th: 7.99%",
    term: "3–12 tháng",
  },
  {
    bank: "VPBank",
    model: "0% lãi + phí, hoặc không phí + lãi tháng",
    fee: "Phí 2–3% hoặc lãi 0.5–1%/tháng",
    term: "3–36 tháng",
  },
  {
    bank: "TPBank",
    model: "0% lãi + phí chuyển đổi",
    fee: "Phí cố định thấp (~55.000đ)",
    term: "3/6/9/12 tháng",
  },
  {
    bank: "VIB",
    model: "0% lãi ban đầu + phí",
    fee: "Phí dao động theo kỳ hạn (xác nhận tại quầy)",
    term: "3–36 tháng",
  },
  {
    bank: "HSBC",
    model: "Phí chuyển đổi (một số đối tác 0%)",
    fee: "~2–4.5%",
    term: "3–36 tháng",
  },
  {
    bank: "Shinhan Bank",
    model: "0% lãi, không phí (theo đối tác)",
    fee: "0%",
    term: "đến 12 tháng",
  },
  {
    bank: "MB Bank",
    model: "0% lãi, phí quản lý",
    fee: "~0.8%/tháng",
    term: "3/6/9/12/18/24 tháng",
  },
  {
    bank: "SHB",
    model: "0% tại đối tác SHB",
    fee: "Phí áp dụng ngoài đối tác",
    term: "—",
  },
  {
    bank: "BIDV",
    model: "0% lãi (nếu thanh toán đúng hạn)",
    fee: "Phí ~2.99% (6 tháng)",
    term: "theo kỳ hạn",
  },
  {
    bank: "HDBank",
    model: "0% lãi + phí",
    fee: "~3.5% (3–6 tháng)",
    term: "3–36 tháng",
  },
  {
    bank: "Eximbank",
    model: "0% lãi, miễn phí tại đối tác; hoặc lãi ưu đãi",
    fee: "Lãi giảm dần: 3th 1.13%/th → 12th 0.92%/th",
    term: "3–12 tháng",
  },
];

/** Số tiền vay ví dụ mặc định khi mở công cụ. */
export const DEFAULT_LOAN_AMOUNT = 20_000_000;

/** Disclaimer chung, hiển thị ở mọi hình thức. */
export const TRA_GOP_DISCLAIMER =
  "Số tiền chỉ mang tính chất tham khảo, các ưu đãi trả góp sẽ được tính vào khi lên hồ sơ chính thức";
