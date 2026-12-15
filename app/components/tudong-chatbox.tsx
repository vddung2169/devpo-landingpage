"use client";

import Script from "next/script";

// Chatbox TuDongChat — hiện trên mọi trang (gắn ở app/layout.tsx).
// Tải chatbox.js sau khi trang tương tác được, rồi mới khởi tạo để không
// chậm lần hiển thị đầu. Cờ window.__tudongChatInit tránh khởi tạo 2 lần.
const TUDONG_CHAT_ID = "gsJtZNz6NAJoBiQY5jYvC";

declare global {
  interface Window {
    TuDongChat?: new (id: string) => { initial: () => void };
    __tudongChatInit?: boolean;
  }
}

export function TuDongChatbox() {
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
