"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

import { whenQuiet } from "@/lib/when-quiet";

// Chatbox TuDongChat — hiện trên mọi trang (gắn ở app/layout.tsx).
// Trang tải xong khoảng 3 giây và khách không đang cuộn thì mới tải chatbox.js,
// để không giành mạng với nội dung và không làm khựng lúc cuộn. Cờ window.__tudongChatInit tránh khởi tạo 2 lần.
const TUDONG_CHAT_ID = "gsJtZNz6NAJoBiQY5jYvC";

declare global {
  interface Window {
    TuDongChat?: new (id: string) => { initial: () => void };
    __tudongChatInit?: boolean;
  }
}

export function TuDongChatbox() {
  const [ready, setReady] = useState(false);
  useEffect(() => whenQuiet(() => setReady(true), 3000), []);
  if (!ready) return null;

  return (
    <Script
      id="tudongchat-chatbox"
      src="https://app.tudongchat.com/js/chatbox.js"
      strategy="afterInteractive"
      onReady={() => {
        if (window.__tudongChatInit || !window.TuDongChat) return;
        window.__tudongChatInit = true;
        const tudong_chatbox = new window.TuDongChat(TUDONG_CHAT_ID);
        tudong_chatbox.initial();
      }}
    />
  );
}
