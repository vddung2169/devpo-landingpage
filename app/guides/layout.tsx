import type { Metadata } from "next";

// Trang /guides là Client Component nên không export được metadata trực tiếp.
// Đặt metadata ở layout của segment này.
export const metadata: Metadata = {
  title: "Cẩm nang iPhone Lock & iPad - Hướng dẫn chọn máy, fix lỗi",
  description:
    "Cẩm nang iPhone Lock: ghép sim, fix lỗi, cập nhật iOS. Cẩm nang iPad: chọn dòng máy, dung lượng, Apple Pencil và kiểm tra iCloud máy cũ.",
  alternates: { canonical: "/guides" },
};

export default function GuidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
