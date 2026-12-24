import { Reveal } from "@/app/components/reveal";
import { Breadcrumbs } from "@/components/ds/breadcrumbs";
import { WithSideBanners } from "@/app/components/side-banners";

/**
 * Khung chung cho từng trang công cụ con (Trả góp / Bypass MDM / Tư vấn máy).
 * Gồm hero + breadcrumb thống nhất, phần thân công cụ truyền vào qua children.
 */
export function ToolPageLayout({
  eyebrow,
  title,
  description,
  icon: Icon,
  parent = { href: "/cong-cu-mua-iphone", label: "Công cụ mua iPhone" },
  children,
  sideBanners,
  popup = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Cấp giữa của breadcrumb; đặt null nếu công cụ nằm ngay dưới trang chủ. */
  parent?: { href: string; label: string } | null;
  children: React.ReactNode;
  /** Bật banner dọc hai bên (chỉ hiện trên màn hình ≥1440px). Truyền đường dẫn trang hiện tại. */
  sideBanners?: string;
  /** Tắt cửa sổ quảng cáo ở màn nhỏ, dùng cho trang khách đang cần sửa máy. */
  popup?: boolean;
}) {
  return (
    <>
      {/* Hero */}
      <section className="w-full border-b border-border bg-surface">
        <div className="container-page pb-section-sm pt-6">
          <Breadcrumbs
            items={[
              { label: "Trang chủ", href: "/" },
              ...(parent ? [{ label: parent.label, href: parent.href }] : []),
              { label: eyebrow },
            ]}
          />

          <div className="mx-auto mt-8 max-w-4xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-caption font-medium text-foreground">
              <Icon className="size-3.5" />
              {eyebrow}
            </p>
            <h1 className="text-h1 mt-5 text-balance text-foreground">
              {title}
            </h1>
            <p className="text-lead mx-auto mt-4 max-w-4xl text-pretty text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* Thân công cụ */}
      {/* Dưới 1440px không có banner hai bên → chừa lề để nội dung không dính mép màn hình */}
      <div className="px-4 py-4 sm:px-6 min-[1440px]:px-0">
        {sideBanners ? (
          <WithSideBanners currentPath={sideBanners} popup={popup}>
            <Reveal>{children}</Reveal>
          </WithSideBanners>
        ) : (
          <div className="mx-auto max-w-5xl">
            <Reveal>{children}</Reveal>
          </div>
        )}
      </div>
    </>
  );
}
