"use client";

import { useCallback, useLayoutEffect, useState } from "react";

const useClientLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/**
 * Bộ lọc nằm trên địa chỉ trang (?loai=lock&tim=iphone+15): xem một máy rồi bấm quay lại
 * vẫn còn nguyên bộ lọc, và gửi link cho người khác được. Giá trị mặc định không ghi lên
 * địa chỉ. `allowed` chặn giá trị lạ gõ tay.
 */
export function useQueryFilters<T extends Record<string, string>>(
  defaults: T,
  allowed: { [K in keyof T]?: readonly string[] },
) {
  // Trang dựng sẵn không biết địa chỉ của khách, nên đọc sau khi gắn, trước khi vẽ
  const [filters, setFilters] = useState<T>(defaults);

  useClientLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = { ...defaults };
    for (const key of Object.keys(defaults) as (keyof T & string)[]) {
      const value = params.get(key);
      if (value && (allowed[key]?.includes(value) ?? true)) next[key] = value as T[typeof key];
    }
    setFilters(next);
    // Chỉ đọc một lần khi mở trang
  }, []);

  const update = useCallback(
    (patch: Partial<T>) => {
      const next = { ...filters, ...patch };
      setFilters(next);
      const params = new URLSearchParams(window.location.search);
      for (const key of Object.keys(defaults)) {
        if (next[key] === defaults[key]) params.delete(key);
        else params.set(key, next[key]);
      }
      const query = params.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
    },
    [filters, defaults],
  );

  return [filters, update] as const;
}
