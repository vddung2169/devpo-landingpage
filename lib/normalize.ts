/**
 * Chuẩn hoá chuỗi tiếng Việt để so khớp không phân biệt dấu / hoa-thường:
 * bỏ dấu thanh, đổi đ → d, gộp khoảng trắng. Nhờ vậy gõ "cam nang" vẫn ra
 * "Cẩm nang", "quoc te" vẫn ra "Quốc tế".
 */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // bỏ dấu thanh
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}
