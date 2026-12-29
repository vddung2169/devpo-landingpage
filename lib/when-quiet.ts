/**
 * Gọi `run` khi trang đã tải xong, qua thêm `delay` ms và khách không cuộn trong 0,8 giây.
 * Dùng cho phần nặng mà khách chưa cần ngay (chatbox, hộp tìm kiếm) để không giành
 * mạng với nội dung đầu trang và không làm khựng lúc đang cuộn. Trả về hàm huỷ.
 */
export function whenQuiet(run: () => void, delay: number): () => void {
  let timer = 0;
  let lastScroll = 0;
  const onScroll = () => {
    lastScroll = performance.now();
  };
  const check = () => {
    const wait = 800 - (performance.now() - lastScroll);
    if (lastScroll > 0 && wait > 0) {
      timer = window.setTimeout(check, wait);
      return;
    }
    window.removeEventListener("scroll", onScroll);
    run();
  };
  const start = () => {
    timer = window.setTimeout(check, delay);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });

  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("load", start);
    window.removeEventListener("scroll", onScroll);
  };
}
