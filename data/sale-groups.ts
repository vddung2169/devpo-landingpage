/**
 * Nhóm săn deal của Dev Pồ (Dun gửi 30/11/2026).
 * Dùng chung cho banner 2 bên, cửa sổ quảng cáo, header, footer và trang chủ.
 * Đổi / thêm nhóm chỉ cần sửa file này.
 */

export type SaleGroup = {
  key: string;
  /** Tên hiển thị */
  name: string;
  /** Dòng phụ dưới tên */
  note: string;
  href: string;
  /** Ảnh icon trong /public */
  icon: string;
  /** Nút nhỏ (pill) */
  short: string;
};

export const SALE_GROUPS: SaleGroup[] = [
  {
    key: "zalo-nhom-4",
    name: "Nhóm Zalo săn deal",
    note: "Zalo · Nhóm 4",
    short: "Nhóm Zalo",
    href: "https://zalo.me/g/5unozsp2e9ij0s5b37pe",
    icon: "/zalo.jpg",
  },
  {
    key: "messenger-bao-gia-1",
    name: "Kênh báo giá 1",
    note: "Messenger",
    short: "Kênh báo giá 1",
    href: "https://www.messenger.com/channel/61576332353912",
    icon: "/mess.jpg",
  },
  {
    key: "messenger-bao-gia-2",
    name: "Kênh báo giá 2",
    note: "Messenger",
    short: "Kênh báo giá 2",
    href: "https://www.messenger.com/channel/61576332353912/AbaW843_TecpMsKD/",
    icon: "/mess.jpg",
  },
];

/** Trang tổng hợp toàn bộ link của shop */
export const SHOP_LINKS_PAGE = "https://beacons.ai/devpo";

/** Lời mời vào nhóm — giữ một giọng ở mọi nơi */
export const SALE_PITCH = {
  title: "Vào nhóm nhận deal hot",
  body: "Máy mới về, giá xả và deal giới hạn được báo trong nhóm trước khi lên web. Miễn phí, rời nhóm lúc nào cũng được.",
};
