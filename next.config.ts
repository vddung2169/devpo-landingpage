import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false, // ẩn header X-Powered-By

  images: {
    // Ưu tiên AVIF > WebP, fallback JPEG/PNG cho trình duyệt cũ
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  // Chuẩn hóa domain: redirect non-www -> www (tránh duplicate content)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "devpo.vn" }],
        destination: "https://www.devpo.vn/:path*",
        permanent: true,
      },
      // Trang sản phẩm cũ trùng nội dung với /products
      { source: "/featured-products", destination: "/products", permanent: true },
      // Đặt cọc iPhone 18 đã xong, máy đang bán sẵn
      {
        source: "/dat-coc-18pro",
        destination: "/products/iphone-18-pro-max-quoc-te",
        permanent: true,
      },
      // Tin ngắn đã gộp vào các bài đầy đủ
      { source: "/news/ma-iccid-moi-nhat", destination: "/imsi-codes", permanent: true },
      {
        source: "/news/fix-loi-danh-ba-iphone-lock",
        destination: "/guides/huong-dan-ghep-sim-iphone-lock",
        permanent: true,
      },
      {
        source: "/news/top-3-sim-ghep-tot-nhat",
        destination: "/guides/huong-dan-ghep-sim-iphone-lock",
        permanent: true,
      },
      {
        source: "/news/co-nen-mua-iphone-14-pro-max-lock",
        destination: "/guides/top-iphone-lock-gia-re-2025",
        permanent: true,
      },
      {
        source: "/news/phan-biet-iphone-lock-gia-quoc-te",
        destination: "/news/iphone-lock-la-gi",
        permanent: true,
      },
      {
        source: "/news/top-dia-chi-mua-ban-iphone-uy-tin-ho-chi-minh",
        destination: "/news/mua-iphone-lock-uy-tin",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
