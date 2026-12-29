"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { whenQuiet } from "@/lib/when-quiet";
import { OPEN_SEARCH_EVENT } from "./open-search-button";

const SearchDialog = dynamic(() => import("./search-dialog"), { ssr: false });

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  // Hộp tìm kiếm tải sau khi trang đã yên, hoặc ngay khi khách sắp bấm
  const [loaded, setLoaded] = useState(false);

  const show = useCallback(() => {
    setLoaded(true);
    setOpen(true);
  }, []);

  useEffect(() => whenQuiet(() => setLoaded(true), 1500), []);

  // Mở nhanh bằng ⌘K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Trang 404 mở ô tìm kiếm qua sự kiện này
  useEffect(() => {
    window.addEventListener(OPEN_SEARCH_EVENT, show);
    return () => window.removeEventListener(OPEN_SEARCH_EVENT, show);
  }, [show]);

  return (
    <>
      {/* Trigger: nút icon tròn ở mọi màn hình */}
      <button
        type="button"
        onPointerEnter={() => setLoaded(true)}
        onFocus={() => setLoaded(true)}
        onClick={show}
        aria-label="Tìm kiếm"
        className={cn(
          "inline-flex items-center gap-2 rounded-full bg-surface text-muted-foreground transition-colors hover:bg-surface-strong hover:text-foreground",
          // Luôn là nút icon tròn 44px (đủ chuẩn vùng chạm của Apple). Header
          // rộng tối đa 1280px, đã có nav + nút "Nhóm deal hot" + số điện thoại;
          // ô tìm kiếm rộng 256px sẽ đè lên menu "Công cụ" (lỗi 03/12/2026).
          // Phím tắt ⌘K vẫn mở được tìm kiếm.
          "h-11 w-11 shrink-0 justify-center",
        )}
      >
        <Search className="h-4 w-4 shrink-0" />
      </button>

      {loaded && <SearchDialog open={open} setOpen={setOpen} />}
    </>
  );
}
