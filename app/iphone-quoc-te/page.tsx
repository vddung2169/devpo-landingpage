import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ds/section";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";
import { CONTACT } from "@/data/contact";
import { LOCK_SAVING_RANGE } from "@/lib/lock-savings";
import { ProductList } from "../components/product-list";

const SITE_URL = "https://www.devpo.vn";
const TITLE = "iPhone Quốc tế TP.HCM - Lắp sim là dùng";
const DESCRIPTION =
  "iPhone Quốc tế tại Dev Pồ, Tân Bình, TP.HCM: lắp sim Việt Nam là dùng, không cần sim ghép. Xem giá từng máy, kiểm tra máy trước khi thanh toán.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/iphone-quoc-te" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: `${SITE_URL}/iphone-quoc-te`,
    siteName: "Dev Pồ - DevpoStore",
    title: `${TITLE} | Dev Pồ`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "iPhone Quốc tế tại Dev Pồ" }],
  },
};

const FAQS = [
  {
    question: "iPhone Quốc tế khác gì iPhone Lock?",
    answer: `Phần cứng như nhau. Máy Quốc tế lắp sim Việt Nam là dùng ngay. Máy Lock bị nhà mạng nước ngoài khoá mạng nên phải xử lý sim (sim ghép hoặc độ EID tuỳ máy) mới dùng được sim Việt Nam, đổi lại rẻ hơn ${LOCK_SAVING_RANGE} đồng tuỳ đời.`,
  },
  {
    question: "Mua iPhone Quốc tế có cần sim ghép không?",
    answer:
      "Không. Lắp sim Viettel, Vinaphone, Mobifone là nghe gọi và dùng mạng được ngay, cập nhật iOS cũng không ảnh hưởng tới sim.",
  },
  {
    question: "Không thấy đời máy cần tìm thì sao?",
    answer:
      "Nhắn Zalo cho Dev Pồ đời máy, dung lượng và màu bạn muốn. Shop kiểm tra kho và báo lại khi có máy.",
  },
];

export default function IphoneQuocTePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Trang chủ", url: SITE_URL },
          { name: "iPhone Quốc tế", url: `${SITE_URL}/iphone-quoc-te` },
        ])}
      />

      <Section tone="surface" size="sm" containerClassName="max-w-3xl text-center">
        <h1 className="text-h1 text-balance text-foreground">iPhone Quốc tế tại TP. Hồ Chí Minh</h1>
        <p className="text-lead mt-3 text-pretty text-muted-foreground">
          Lắp sim Việt Nam là dùng, không cần sim ghép, cập nhật iOS thoải mái.
        </p>
      </Section>

      <Section tone="plain" size="sm">
        <ProductList category="quocte" />
      </Section>

      <Section tone="surface" size="sm">
        <SectionHeader
          align="center"
          title="Muốn đời máy cao hơn với cùng số tiền?"
          description={`iPhone Lock cùng đời, cùng dung lượng đang rẻ hơn ${LOCK_SAVING_RANGE}. Dev Pồ xử lý sim sẵn trước khi giao và fix lỗi sim trọn đời.`}
        />
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/iphonelock">Xem iPhone Lock</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">Nhắn Zalo tư vấn</a>
          </Button>
        </div>
      </Section>

      <FaqSection
        items={FAQS}
        title="Câu hỏi về iPhone Quốc tế"
        subtitle="Những điều khách hay hỏi trước khi chọn máy Quốc tế"
      />
    </>
  );
}
