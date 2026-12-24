import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ds/section";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import { LOCK_SAVING_RANGE } from "@/lib/lock-savings";
import { ProductList } from "../components/product-list";
import { ProductQuiz } from "../components/product-quiz";

export const metadata: Metadata = {
  title: "iPhone Lock TP.HCM - Bảng giá, fix lỗi sim trọn đời",
  description:
    "Bảng giá iPhone Lock tại Dev Pồ, Tân Bình, TP.HCM. Máy zin nguyên bản, xử lý sim sẵn trước khi giao, fix lỗi sim ghép miễn phí trọn đời.",
  keywords: [
    "iphone lock",
    "iphone lock hcm",
    "iphone lock tphcm",
    "iphone lock giá rẻ",
    "mua iphone lock",
    "iphone lock nhật",
    "iphone lock mỹ",
    "ghép sim iphone lock",
    "iphone lock uy tín",
  ],
  alternates: { canonical: "/iphonelock" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://www.devpo.vn/iphonelock",
    siteName: "Dev Pồ - DevpoStore",
    title: "iPhone Lock TP.HCM - Giá tốt, bảo hành trọn đời | Dev Pồ",
    description:
      "Mua iPhone Lock giá rẻ, uy tín tại TP. Hồ Chí Minh. Ghép sim ổn định, fix lỗi & bảo hành trọn đời tại Dev Pồ.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "iPhone Lock tại Dev Pồ" }],
  },
};

// Một nguồn FAQ duy nhất: <FaqSection> vừa render accordion vừa sinh FAQPage
// JSON-LD từ chính mảng này, nên nội dung hiển thị và structured data không
// bao giờ lệch nhau (bản cũ khai báo hai nơi, phải sửa tay cả hai).
const IPHONE_LOCK_FAQS = [
  {
    question: "iPhone Lock là gì?",
    answer: `iPhone Lock là máy bị nhà mạng nước ngoài (Nhật, Mỹ...) khoá mạng, cần sim ghép hoặc độ EID để dùng sim Việt Nam. Dev Pồ xử lý sim sẵn trước khi giao. Cùng đời, cùng dung lượng, máy Lock tại Dev Pồ rẻ hơn máy Quốc tế ${LOCK_SAVING_RANGE} đồng.`,
  },
  {
    question: "Mua iPhone Lock ở TP.HCM chỗ nào uy tín?",
    answer:
      "Dev Pồ là địa chỉ mua iPhone Lock uy tín tại TP. Hồ Chí Minh, máy zin nguyên bản, ghép sim ổn định, hỗ trợ fix lỗi và bảo hành lỗi sim ghép trọn đời.",
  },
  {
    question: "iPhone Lock có bị lỗi sim ghép không?",
    answer:
      "iPhone Lock có thể gặp lỗi sim ghép sau khi cập nhật iOS. Tại Dev Pồ, khách hàng được hỗ trợ fix lỗi sim ghép miễn phí và bảo hành trọn đời.",
  },
];

const REASONS = [
  `Rẻ hơn bản Quốc tế ${LOCK_SAVING_RANGE} đồng tuỳ đời, máy zin nguyên bản.`,
  "Ghép sim ổn định, sóng khỏe, hỗ trợ fix lỗi sim ghép miễn phí sau khi cập nhật iOS.",
  "Bảo hành lỗi sim ghép trọn đời, đổi trả rõ ràng, minh bạch.",
  "Cửa hàng iPhone Lock uy tín tại TP. Hồ Chí Minh, tư vấn tận tâm trước và sau khi mua.",
];

export default function IphoneLockPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Trang chủ", url: "https://www.devpo.vn" },
          { name: "iPhone Lock", url: "https://www.devpo.vn/iphonelock" },
        ])}
      />

      {/* Hero SEO — chứa H1 nhắm từ khóa chính "iPhone Lock" */}
      <Section tone="surface" containerClassName="max-w-3xl text-center">
        <h1 className="text-h1 text-balance text-foreground">
          iPhone Lock giá tốt, uy tín tại TP. Hồ Chí Minh
        </h1>
        <p className="text-lead mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
          Dev Pồ chuyên cung cấp{" "}
          <strong className="font-semibold text-foreground">iPhone Lock</strong>{" "}
          (Nhật, Mỹ) zin nguyên bản, giá rẻ hơn bản Quốc tế mà cấu hình vẫn cao
          cấp. Ghép sim ổn định, hỗ trợ fix lỗi và bảo hành lỗi sim ghép trọn đời
          tại{" "}
          <strong className="font-semibold text-foreground">
            TP. Hồ Chí Minh
          </strong>
          .
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="#danh-sach">Xem iPhone Lock đang bán</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#quiz">Chưa biết chọn đời nào?</Link>
          </Button>
        </div>
      </Section>

      <Section id="danh-sach" tone="plain" size="sm" className="scroll-mt-20">
        <SectionHeader
          title="iPhone Lock đang bán"
          description="Giá đã gồm xử lý sim. Nhắn Zalo để hỏi màu và dung lượng còn hàng."
        />
        <ProductList category="lock" />
      </Section>

      {/* Trắc nghiệm tư vấn chọn máy */}
      <Section id="quiz" tone="surface" containerClassName="max-w-4xl">
        <SectionHeader
          align="center"
          title="Chọn đời máy hợp với bạn"
          description="Trả lời 3 câu, Dev Pồ gợi ý máy theo ngân sách và nhu cầu."
        />
        <ProductQuiz />
      </Section>

      {/* Nội dung SEO — vì sao chọn iPhone Lock tại Dev Pồ */}
      <Section tone="plain" containerClassName="max-w-3xl">
        <h2 className="text-h2 text-foreground">
          Vì sao nên mua iPhone Lock tại Dev Pồ?
        </h2>
        <ul className="mt-6 flex flex-col gap-3">
          {REASONS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Check
                className="mt-0.5 size-5 shrink-0 text-success"
                aria-hidden="true"
              />
              <span className="text-lead text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSection
        items={IPHONE_LOCK_FAQS}
        title="Câu hỏi thường gặp về iPhone Lock"
        subtitle="Những điều khách hỏi nhiều nhất trước khi chọn một chiếc iPhone Lock"
      />
    </>
  );
}
