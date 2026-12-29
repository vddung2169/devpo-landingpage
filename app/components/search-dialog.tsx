"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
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

/** Hộp tìm kiếm. Tách khỏi nút bấm vì kéo theo dữ liệu máy và bài viết, chỉ tải khi cần. */
export default function SearchDialog({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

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
    [router, setOpen],
  );

  return (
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
  );
}
