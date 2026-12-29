// =============================================================================
// Chỉ mục tìm kiếm toàn trang (global search) cho devpo.vn
// Gom mọi nội dung có thể tìm kiếm — sản phẩm, bài cẩm nang và các trang tĩnh —
// về một mảng phẳng để component GlobalSearch lọc phía client.
// Dữ liệu build sẵn tại module-load nên tìm kiếm chạy tức thì, không cần API.
// =============================================================================

import { CONTACT } from "@/data/contact";
import { policies } from "@/data/policies";
import { products, categoryLabel, priceToNumber, type Product } from "@/data/products";
import { modelName } from "@/lib/lock-savings";
import {
  indexDoc,
  search,
  type IndexedDoc,
  type SearchFields,
  type SearchOutcome,
} from "@/lib/search-engine";
import { guides, guideCategoryLabel, getGuidePath } from "@/data/guides";

export type SearchDocType = "product" | "guide" | "page";

export interface SearchDoc {
  /** Khoá duy nhất để React render + cmdk value */
  id: string;
  type: SearchDocType;
  /** Tiêu đề hiển thị */
  title: string;
  /** Dòng phụ hiển thị bên dưới tiêu đề (giá, nhóm bài, mô tả trang…) */
  subtitle: string;
  /** Đường dẫn điều hướng khi chọn */
  href: string;
}

// Các trang tĩnh quan trọng — để người dùng nhảy nhanh tới điểm đến
const staticPages: SearchDoc[] = [
  {
    id: "page-home",
    type: "page",
    title: "Trang chủ",
    subtitle: "Dev Pồ — iPhone Lock, Quốc tế & iPad uy tín",
    href: "/",
  },
  {
    id: "page-products",
    type: "page",
    title: "Tất cả sản phẩm",
    subtitle: "Danh sách iPhone Lock, Quốc tế và iPad",
    href: "/products",
  },
  {
    id: "page-iphone-lock",
    type: "page",
    title: "iPhone Lock",
    subtitle: "Danh sách và giá iPhone Lock đang bán",
    href: "/iphonelock",
  },
  {
    id: "page-iphone-quoc-te",
    type: "page",
    title: "iPhone Quốc tế",
    subtitle: "Danh sách và giá iPhone Quốc tế đang bán",
    href: "/iphone-quoc-te",
  },
  {
    id: "page-contact",
    type: "page",
    title: "Cửa hàng, địa chỉ và liên hệ",
    subtitle: `${CONTACT.address} · ${CONTACT.phone}`,
    href: "/#cua-hang",
  },
  {
    id: "page-meo",
    type: "page",
    title: "Mẹo iPhone iPad",
    subtitle: "Mẹo hay: video thủ thuật ngắn, làm theo được ngay",
    href: "/meo-iphone-ipad",
  },
  {
    id: "page-ipad",
    type: "page",
    title: "iPad cũ giá tốt",
    subtitle: "iPad Pro, Air, Gen, lọc theo dòng máy, Wi-Fi/Cellular, dung lượng",
    href: "/ipad",
  },
  {
    id: "page-guides",
    type: "page",
    title: "Cẩm nang iPhone",
    subtitle: "Bài viết hướng dẫn, so sánh, thủ thuật",
    href: "/guides",
  },
  {
    id: "page-news",
    type: "page",
    title: "Tin tức iPhone Lock",
    subtitle: "Mã ICCID, tình hình sim ghép & tin mới nhất",
    href: "/news",
  },
  {
    id: "page-imsi",
    type: "page",
    title: "Mã IMSI nhà mạng",
    subtitle: "Bảng mã IMSI, TMSI, GID fix lỗi iPhone Lock",
    href: "/imsi-codes",
  },
  {
    id: "page-fix-loi",
    type: "page",
    title: "Hướng dẫn fix lỗi iPhone Lock",
    subtitle: "Không dịch vụ, không có sim, sim không hợp lệ — sim ghép, CNC EID, E-Sim EID",
    href: "/fix-loi",
  },
  {
    id: "page-tools",
    type: "page",
    title: "Công cụ mua iPhone",
    subtitle: "Máy tính trả góp, quiz chọn máy & bypass MDM",
    href: "/cong-cu-mua-iphone",
  },
  {
    id: "page-tools-tra-gop",
    type: "page",
    title: "Công cụ tính trả góp iPhone",
    subtitle: "Ước tính lãi & tổng tiền: thẻ tín dụng 0%, HD Saison, Home Credit",
    href: "/cong-cu-mua-iphone/tra-gop",
  },
  {
    id: "page-tools-bypass-mdm",
    type: "page",
    title: "Bypass MDM iPhone/iPad",
    subtitle: "Hướng dẫn skip khoá quản lý từ xa",
    href: "/cong-cu-mua-iphone/bypass-mdm",
  },
  {
    id: "page-tools-tu-van-may",
    type: "page",
    title: "Tư vấn chọn iPhone",
    subtitle: "Quiz 3 câu hỏi tìm đúng máy hợp bạn",
    href: "/cong-cu-mua-iphone/tu-van-may",
  },
];

// Trang tĩnh: những chữ khách hay gõ mà tiêu đề và mô tả chưa có
const pageKeywords: Record<string, string> = {
  "page-contact": "liên hệ hotline số điện thoại zalo messenger bản đồ giờ mở cửa thu máy bán máy thu cũ đổi mới lên đời",
  "page-fix-loi": "esim mất sóng no service sửa sim",
  "page-imsi": "iccid mã sim",
  "page-tools-tra-gop": "trả góp góp trả trước mirae spaylater tpbank",
  "page-tools-tu-van-may": "chọn máy nên mua máy nào",
};

// Chỉ mục dựng sẵn 1 lần khi import module
export const searchIndex: SearchDoc[] = [];
const indexed: IndexedDoc<SearchDoc>[] = [];

function add(doc: SearchDoc, fields: SearchFields) {
  searchIndex.push(doc);
  indexed.push(indexDoc(doc, fields));
}

/** Trường tìm kiếm của một máy. Tên luôn kèm Lock / Quốc tế, kể cả máy có tên không ghi. */
export function productFields(p: Product): SearchFields {
  return {
    title: p.category === "ipad" ? p.name : `${modelName(p)} ${p.category === "lock" ? "Lock" : "Quốc tế"}`,
    keywords: [p.storage, p.simType, p.condition, p.battery, ...(p.storageOptions ?? [])].join(" "),
    body: [p.description, ...p.features].join(" "),
    price: priceToNumber(p.priceFrom),
  };
}

for (const p of products) {
  add(
    {
      id: `product-${p.slug}`,
      type: "product",
      title: p.name,
      subtitle: `${categoryLabel[p.category]} · ${p.storage} · ${p.priceFrom}`,
      href: `/products/${p.slug}`,
    },
    productFields(p),
  );
}

for (const g of guides) {
  add(
    {
      id: `guide-${g.slug}`,
      type: "guide",
      title: g.title,
      subtitle: `${guideCategoryLabel[g.category]} · ${g.readingTime} phút đọc`,
      href: getGuidePath(g),
    },
    { title: g.title, keywords: g.tags.join(" "), body: g.excerpt },
  );
}

for (const p of staticPages) {
  add(p, { title: p.title, keywords: `${p.subtitle} ${pageKeywords[p.id] ?? ""}`, boost: 2 });
}

for (const p of policies) {
  add(
    {
      id: `policy-${p.slug}`,
      type: "page",
      title: p.title,
      subtitle: p.summary,
      href: `/chinh-sach/${p.slug}`,
    },
    { title: p.title, keywords: "chính sách", body: p.summary, boost: 2 },
  );
}

/** Tìm trên toàn bộ sản phẩm, bài viết và trang. exact = false: chỉ là kết quả gần nhất. */
export function searchDocs(query: string, limit = 8): SearchOutcome<SearchDoc> {
  return search(indexed, query, limit);
}
