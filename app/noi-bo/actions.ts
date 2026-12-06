"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  NOI_BO_COOKIE,
  checkNoiBoPin,
  noiBoToken,
  safeNoiBoPath,
} from "@/lib/noi-bo-auth";

export type PinState = { error?: string };

/**
 * Kiểm tra mã PIN. Đúng -> đặt cookie httpOnly rồi chuyển vào khu nội bộ.
 * Sai -> trả về thông báo lỗi (không tiết lộ PIN).
 */
export async function verifyPin(
  _prev: PinState,
  formData: FormData,
): Promise<PinState> {
  const pin = String(formData.get("pin") ?? "").trim();

  const token = await noiBoToken();
  if (!token) {
    return { error: "Khu nội bộ chưa được cấu hình. Liên hệ quản trị." };
  }
  if (!checkNoiBoPin(pin)) {
    // Chậm lại một chút để việc dò PIN tốn thời gian hơn.
    await new Promise((r) => setTimeout(r, 1000));
    return { error: "Mã PIN không đúng. Vui lòng thử lại." };
  }

  const cookieStore = await cookies();
  cookieStore.set(NOI_BO_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 ngày
  });

  redirect(safeNoiBoPath(String(formData.get("from") ?? "")));
}
