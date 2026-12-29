"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Smartphone,
  BookOpen,
  FileText,
  ArrowRight,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { CONTACT } from "@/data/contact";
import { cn } from "@/lib/utils";
import { OPEN_SEARCH_EVENT } from "./open-search-button";
import {
  searchDocs,
  searchIndex,
  type SearchDocType,
  type SearchDoc,
} from "@/lib/search-index";

// Icon + nhãn nhóm theo loại tài liệu
const TYPE_META: Record<
  SearchDocType,
  { label: string; icon: typeof Smartphone }
> = {
  product: { label: "Sản phẩm", icon: Smartphone },
  guide: { label: "Cẩm nang", icon: BookOpen },
  page: { label: "Trang", icon: FileText },
};

// Thứ tự hiển thị nhóm gợi ý; khi đang tìm thì nhóm khớp nhất lên trước
const GROUP_ORDER: SearchDocType[] = ["product", "guide", "page"];

// Gợi ý khi ô tìm kiếm còn trống: vài trang tĩnh + sản phẩm/bài viết đầu tiên
const SUGGESTIONS: SearchDoc[] = [
  ...searchIndex.filter((d) => d.type === "page").slice(0, 3),
  ...searchIndex.filter((d) => d.type === "product").slice(0, 3),
  ...searchIndex.filter((d) => d.type === "guide").slice(0, 2),
];

export function GlobalSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Mở nhanh bằng ⌘K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Trang 404 mở ô tìm kiếm qua sự kiện này
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
  }, []);

  // Reset truy vấn mỗi khi đóng để lần mở sau bắt đầu sạch
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const { groups: results, exact } = useMemo(() => {
    const searching = query.trim().length > 0;
    const { items: docs, exact } = searching
      ? searchDocs(query, 12)
      : { items: SUGGESTIONS, exact: true };
    // docs đã xếp theo điểm, nên nhóm của kết quả đầu tiên là nhóm khớp nhất
    const order = searching ? [...new Set(docs.map((d) => d.type))] : GROUP_ORDER;
    // Gom theo loại để render thành từng nhóm có tiêu đề
    const groups = order.map((type) => ({
      type,
      items: docs.filter((d) => d.type === type),
    })).filter((g) => g.items.length > 0);
    return { groups, exact };
  }, [query]);

  const handleSelect = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  return (
    <>
      {/* Trigger: nút icon tròn ở mọi màn hình */}
      <button
        type="button"
        onClick={() => setOpen(true)}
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

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Tìm kiếm"
        description="Tìm sản phẩm, bài cẩm nang và các trang trên Dev Pồ"
        commandProps={{ shouldFilter: false }}
        className="top-[15%] translate-y-0"
      >
        <CommandInput
          value={query}
          onValueChange={setQuery}
          placeholder="Tìm iPhone, iPad, cẩm nang, mã IMSI…"
        />
        <CommandList className="max-h-[60vh]">
          <CommandEmpty>
            Không tìm thấy kết quả cho{" "}
            <span className="font-medium text-foreground">
              &ldquo;{query}&rdquo;
            </span>
            .{" "}
            <a
              href={CONTACT.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Hỏi Dev Pồ qua Zalo
            </a>
          </CommandEmpty>

          {!exact && results.length > 0 && (
            <p className="px-4 pt-3 text-xs text-muted-foreground">
              Chưa có kết quả khớp hẳn. Đây là các kết quả gần nhất.
            </p>
          )}

          {results.map((group) => {
            const meta = TYPE_META[group.type];
            return (
              <CommandGroup
                key={group.type}
                heading={query.trim() ? meta.label : `Gợi ý · ${meta.label}`}
              >
                {group.items.map((doc) => {
                  const Icon = meta.icon;
                  return (
                    <CommandItem
                      key={doc.id}
                      value={doc.id}
                      onSelect={() => handleSelect(doc.href)}
                      className="group cursor-pointer gap-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium text-foreground">
                          {doc.title}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {doc.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-data-[selected=true]:opacity-100" />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            );
          })}
        </CommandList>
      </CommandDialog>
    </>
  );
}
