"use client";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Tên sự kiện mà GlobalSearch lắng nghe để mở ô tìm kiếm chung. */
export const OPEN_SEARCH_EVENT = "devpo:open-search";

export function OpenSearchButton({ children }: { children: React.ReactNode }) {
  return (
    <Button size="lg" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}>
      <Search className="size-5" aria-hidden="true" />
      {children}
    </Button>
  );
}
