import { CONTACT, REVIEW_QUOTES } from "./home-data";
import { ArrowLink } from "./arrow-link";
import { PhotoStrip } from "./photo-strip";

/** Bằng chứng tin cậy: lời khách + link đánh giá Google Maps + dải ảnh khách chạy ngang 1 hàng. */
export function CustomerProof() {
  return (
    <section id="khach" aria-labelledby="khach-title" className="scroll-mt-20 py-section">
      <div className="container-page">
        <div className="mb-block flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="khach-title" className="text-h2 text-foreground">Khách nhận máy tại cửa hàng</h2>
          </div>
          <ArrowLink href={CONTACT.tiktok} external>Xem thêm trên TikTok</ArrowLink>
        </div>

        <div className="mb-6 grid gap-x-8 lg:grid-cols-[1fr_1fr_auto]">
          {REVIEW_QUOTES.map((quote) => (
            <figure key={quote.id} className="border-t border-border-strong py-5">
              <blockquote className="text-lead font-medium leading-normal tracking-tight">
                “{quote.text}”
              </blockquote>
              <figcaption className="mt-3 text-caption text-muted-foreground">
                {quote.who} · {quote.detail}
              </figcaption>
            </figure>
          ))}
          <div className="border-t border-border-strong py-5">
            <ArrowLink href={CONTACT.maps} external>Xem đánh giá trên Google Maps</ArrowLink>
          </div>
        </div>

      </div>

      <PhotoStrip />
    </section>
  );
}
