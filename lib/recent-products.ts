// Máy khách vừa xem, chỉ lưu trên chính trình duyệt của khách.
const KEY = "devpo_recent_products";
const MAX = 8;

export function readRecent(): string[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return []; // trình duyệt chặn lưu trữ hoặc dữ liệu hỏng
  }
}

export function rememberProduct(slug: string): void {
  try {
    const next = [slug, ...readRecent().filter((s) => s !== slug)].slice(0, MAX);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // không lưu được thì thôi, trang vẫn chạy bình thường
  }
}
