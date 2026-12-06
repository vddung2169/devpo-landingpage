// Cấu hình cổng PIN cho khu vực nội bộ (/noi-bo/*) và các API chỉ dành cho nội bộ.
// Chỉ dùng phía server (middleware, server action, route API) — KHÔNG import từ
// client component.
//
// Mã PIN và khoá ký cookie nằm trong BIẾN MÔI TRƯỜNG (repo này để công khai,
// nên tuyệt đối không viết PIN/khoá vào code):
//   NOI_BO_PIN     mã PIN mở khoá (nên dài từ 6 chữ số)
//   NOI_BO_SECRET  chuỗi ngẫu nhiên dài, dùng để ký cookie
// Thiếu một trong hai => khu nội bộ KHOÁ HẲN (không ai vào được), không mở toang.
// Đổi PIN hoặc đổi SECRET => mọi phiên đã mở khoá trước đó tự hết hiệu lực.

/** Tên cookie đánh dấu đã mở khoá. */
export const NOI_BO_COOKIE = "noibo_auth";

/** Trang nhập PIN. */
export const NOI_BO_LOGIN_PATH = "/noi-bo/dang-nhap";

/** Trang mặc định sau khi mở khoá. */
export const NOI_BO_HOME_PATH = "/noi-bo/tra-gop";

function readConfig(): { pin: string; secret: string } | null {
  const pin = (process.env.NOI_BO_PIN ?? "").trim();
  const secret = (process.env.NOI_BO_SECRET ?? "").trim();
  if (!pin || secret.length < 16) return null;
  return { pin, secret };
}

/** So sánh 2 chuỗi không để lộ thời gian (tránh đoán dần từng ký tự). */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Giá trị cookie hợp lệ hiện tại (ký từ SECRET + PIN). null nếu chưa cấu hình. */
export async function noiBoToken(): Promise<string | null> {
  const cfg = readConfig();
  if (!cfg) return null;
  return hmacHex(cfg.secret, `noibo:v2:${cfg.pin}`);
}

/** Cookie gửi lên có phải phiên nội bộ hợp lệ không. */
export async function isNoiBoAuthed(cookieValue: string | undefined | null): Promise<boolean> {
  if (!cookieValue) return false;
  const token = await noiBoToken();
  return !!token && safeEqual(cookieValue, token);
}

/** Kiểm tra mã PIN người dùng nhập. */
export function checkNoiBoPin(pin: string): boolean {
  const cfg = readConfig();
  return !!cfg && safeEqual(pin, cfg.pin);
}

/** Chỉ cho phép redirect nội bộ hợp lệ (tránh open-redirect). */
export function safeNoiBoPath(from: string | undefined | null): string {
  if (
    typeof from === "string" &&
    from.startsWith("/noi-bo") &&
    !from.startsWith("//") &&
    !from.startsWith(NOI_BO_LOGIN_PATH)
  ) {
    return from;
  }
  return NOI_BO_HOME_PATH;
}
