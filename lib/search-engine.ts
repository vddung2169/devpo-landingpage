import { normalize } from "@/lib/normalize";

// =============================================================================
// Bộ tìm kiếm dùng chung cho ô tìm kiếm toàn trang và ô lọc ở /products.
//
// Khách gõ tắt ("15prm", "ip15", "17 pro max qt"), gõ sai ("ihpone") và gõ theo
// tầm tiền ("iphone dưới 10 triệu"). Cách làm:
//   1. Đưa câu gõ về cùng một dạng với dữ liệu (viết tắt, dính chữ, dung lượng).
//   2. So theo TỪ, không so theo chuỗi con. Số đời máy phải khớp đúng và phải nằm
//      ở tên hoặc thông số, để "iphone 11" không ra iPhone 16 vì trùng số trong mô tả.
//   3. Không có máy khớp đủ thì trả về máy gần nhất kèm exact = false, để giao
//      diện nói rõ là gần đúng.
// =============================================================================

export interface SearchFields {
  /** Tên máy, tiêu đề bài: quan trọng nhất */
  title: string;
  /** Thông số, thẻ, từ khoá phụ */
  keywords?: string;
  /** Mô tả dài: chỉ để vớt thêm, điểm thấp */
  body?: string;
  /** Giá dạng số, 0 = "Liên hệ". Chỉ sản phẩm mới có */
  price?: number;
  /** Cộng nhẹ khi cần ưu tiên loại nội dung */
  boost?: number;
}

export interface IndexedDoc<T> {
  item: T;
  title: string[];
  titleText: string;
  keywords: Set<string>;
  keywordText: string;
  body: Set<string>;
  price?: number;
  boost: number;
}

export interface SearchOutcome<T> {
  items: T[];
  /** false = không có kết quả khớp hết từ khoá, đây chỉ là các kết quả gần nhất */
  exact: boolean;
}

interface PriceRange {
  min: number;
  max: number;
}

/** Viết tắt và cách gõ dính hay gặp, đưa về một dạng chung. */
const REWRITES: [RegExp, string][] = [
  [/\be[\s-]sim\b/g, "esim"],
  [/\bwi[\s-]fi\b/g, "wifi"],
  [/\bpro\s*max\b|\bprm(ax)?\b/g, "pro max"],
  [/\b(\d{2})\s*(pm|prm|prmax|promax)\b/g, "$1 pro max"],
  [/\b(\d{2})(pro|plus|air|mini|lock)/g, "$1 $2"],
  [/\bip(?=\s*\d)/g, "iphone "],
  [/\b(iphone|ipad|ios|air|gen|pencil|mini|pro)(\d)/g, "$1 $2"],
  [/\b(qt|qte|quocte)\b/g, "quoc te"],
  [/\b(1\d) e\b/g, "$1e"],
  [/(\d),(?=\d)/g, "$1."],
  [/\b(\d{2,3})\s*(gb|g)\b/g, "$1gb"],
  [/\b(\d)\s*tb\b/g, "$1tb"],
];

/** Từ đệm: tính điểm nhẹ, và bỏ qua được khi câu gõ không ra kết quả nào. */
const FILLER = new Set(
  "gia re mua ban cu tot nhat o dau bao nhieu cho co toi muon can tim may cai con chiec hang shop la va thuong loai dong cach".split(" "),
);

function canonical(input: string): string {
  let s = normalize(input);
  for (const [pattern, to] of REWRITES) s = s.replace(pattern, to);
  return s;
}

/** Tách từ, giữ dấu chấm giữa hai chữ số (12.9 inch). */
function words(text: string): string[] {
  return text.match(/\d+\.\d+|[a-z0-9]+/g) ?? [];
}

const NUM = String.raw`(\d+(?:[.,]\d+)?)`;
const UNIT = String.raw`\s*(?:trieu|tr|cu)\b`;
const toVnd = (raw: string) => Number(raw.replace(",", ".")) * 1_000_000;

/** Tách tầm tiền ra khỏi câu gõ: "dưới 10 triệu", "10-15tr", "trên 20 củ", "tầm 8tr". */
function takePrice(text: string): { rest: string; range: PriceRange | null } {
  const rules: [RegExp, (m: RegExpMatchArray) => PriceRange][] = [
    [
      new RegExp(`(?:tu\\s*)?${NUM}(?:${UNIT})?\\s*(?:-|den|toi)\\s*${NUM}${UNIT}`),
      (m) => ({ min: toVnd(m[1]), max: toVnd(m[2]) }),
    ],
    [
      new RegExp(`(?:duoi|toi da|khong qua|<)\\s*${NUM}${UNIT}`),
      (m) => ({ min: 0, max: toVnd(m[1]) }),
    ],
    [
      new RegExp(`(?:tren|tu|>)\\s*${NUM}${UNIT}`),
      (m) => ({ min: toVnd(m[1]), max: Infinity }),
    ],
    [
      new RegExp(`(?:tam|khoang|gia)?\\s*${NUM}${UNIT}`),
      (m) => ({ min: toVnd(m[1]) * 0.85, max: toVnd(m[1]) * 1.15 }),
    ],
  ];
  for (const [pattern, build] of rules) {
    const m = text.match(pattern);
    if (m) return { rest: text.replace(m[0], " "), range: build(m) };
  }
  return { rest: text, range: null };
}

export function indexDoc<T>(item: T, fields: SearchFields): IndexedDoc<T> {
  const title = words(canonical(fields.title));
  const keywords = words(canonical(fields.keywords ?? ""));
  return {
    item,
    title,
    titleText: title.join(" "),
    keywords: new Set(keywords),
    keywordText: keywords.join(" "),
    body: new Set(words(canonical(fields.body ?? ""))),
    price: fields.price,
    boost: fields.boost ?? 0,
  };
}

/** Hai từ có lệch nhau tối đa một lỗi gõ không (thừa, thiếu, sai hoặc đảo một chữ). */
function oneTypoApart(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
    );
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

const hasDigit = (token: string) => /\d/.test(token);

/** Khớp một từ khoá với một từ trong dữ liệu: 0 = không khớp, 1 = trùng hẳn. */
function wordMatch(token: string, word: string, typing: boolean): number {
  if (token === word) return 1;
  if (hasDigit(token)) {
    // "256" khớp "256gb"; đang gõ dở "iphone 1" thì vẫn gợi ý các đời 1x
    if (word === `${token}gb`) return 1;
    return typing && token === "1" && /^1\d$/.test(word) ? 0.5 : 0;
  }
  return typing && token.length >= 2 && word.startsWith(token) ? 0.7 : 0;
}

function bestMatch(token: string, list: Iterable<string>, typing: boolean): number {
  let best = 0;
  for (const word of list) {
    best = Math.max(best, wordMatch(token, word, typing));
    if (best === 1) break;
  }
  return best;
}

function tokenScore<T>(doc: IndexedDoc<T>, token: string, typing: boolean): number {
  const inName = Math.max(
    bestMatch(token, doc.title, typing) * 10,
    bestMatch(token, doc.keywords, typing) * 5,
  );
  // Số (đời máy, dung lượng) chỉ tính khi nằm ở tên hoặc thông số
  if (inName > 0 || hasDigit(token)) return inName;
  return bestMatch(token, doc.body, typing);
}

/** Sửa lỗi gõ theo vốn từ của tên máy, tiêu đề, từ khoá. */
function fixTypos<T>(docs: IndexedDoc<T>[], tokens: string[]): string[] {
  const vocabulary = new Map<string, number>();
  const known = new Set<string>();
  for (const doc of docs) {
    for (const w of doc.body) known.add(w);
    for (const w of new Set([...doc.title, ...doc.keywords])) {
      vocabulary.set(w, (vocabulary.get(w) ?? 0) + 1);
    }
  }
  return tokens.map((token) => {
    // Từ tiếng Việt ngắn lệch một chữ là thành từ khác (lưng, dung), nên chỉ sửa từ dài
    if (token.length < 5 || hasDigit(token) || vocabulary.has(token) || known.has(token)) return token;
    let best = token;
    let bestCount = 0;
    for (const [word, count] of vocabulary) {
      if (!hasDigit(word) && count > bestCount && oneTypoApart(token, word)) {
        best = word;
        bestCount = count;
      }
    }
    return best;
  });
}

/** Khoảng cách tới đời máy khách tìm: hết iPhone 11 thì đưa iPhone 12 lên trước. */
function modelDistance<T>(doc: IndexedDoc<T>, wanted: number | undefined): number {
  if (wanted === undefined) return 0;
  if (doc.price === undefined) return 99;
  const models = doc.title.map((w) => parseInt(w, 10)).filter((n) => n > 0 && n < 100);
  return models.length ? Math.min(...models.map((n) => Math.abs(n - wanted))) : 99;
}

export function search<T>(docs: IndexedDoc<T>[], query: string, limit = Infinity): SearchOutcome<T> {
  const { rest, range } = takePrice(canonical(query));
  const typed = words(rest);
  if (typed.length === 0 && !range) return { items: [], exact: true };

  const pool = range
    ? docs.filter((d) => d.price !== undefined && d.price > 0 && d.price >= range.min && d.price <= range.max)
    : docs;

  const run = (tokens: string[], minCoverage: number) => {
    const partial = minCoverage < 1;
    const model = partial ? tokens.find((t) => /^\d{1,2}$/.test(t)) : undefined;
    const wanted = model ? Number(model) : undefined;
    const hasWords = tokens.some((t) => !hasDigit(t));
    const phrase = tokens.join(" ");
    const pairs = tokens.slice(1).map((t, i) => `${tokens[i]} ${t}`);

    const hits = pool.flatMap((doc, order) => {
      const scores = tokens.map((t, i) => tokenScore(doc, t, i === tokens.length - 1));
      const matched = scores.filter((s) => s > 0).length;
      if (tokens.length > 0 && matched / tokens.length < minCoverage) return [];
      // Chỉ trùng con số thì không tính là gần: "iphone 11" không ra iPad 11 inch
      if (partial && hasWords && !tokens.some((t, i) => !hasDigit(t) && scores[i] > 1)) return [];

      const extraWords = doc.title.filter((w) => !tokens.includes(w)).length;
      const score =
        scores.reduce((sum, s, i) => sum + (FILLER.has(tokens[i]) ? s * 0.3 : s), 0) +
        (phrase && ` ${doc.titleText} `.includes(` ${phrase} `) ? 8 : 0) +
        // Hai từ đứng liền nhau đúng thứ tự: "ghép sim" khác "sim ghép"
        pairs.filter((pair) => ` ${doc.titleText} `.includes(` ${pair} `)).length * 3 +
        (phrase && `${doc.titleText} `.startsWith(`${phrase} `) ? 3 : 0) +
        (phrase && ` ${doc.keywordText} `.includes(` ${phrase} `) ? 4 : 0) -
        // Đã lọc theo tầm tiền thì xếp theo giá, không xếp theo độ ngắn của tên
        (range ? 0 : Math.min(extraWords, 8) * 0.5) +
        // Không có đúng thứ khách tìm: đưa máy đang bán lên trước trang và bài viết
        (partial && doc.price !== undefined ? 4 : 0) +
        doc.boost;
      return [{ doc, order, score, distance: modelDistance(doc, wanted) }];
    });

    // Bỏ các kết quả chỉ dính vài chữ trong mô tả khi đã có kết quả khớp rõ
    const top = Math.max(0, ...hits.map((h) => h.score));
    return hits
      .filter((h) => h.score >= top * 0.3)
      .sort(
        (a, b) =>
          a.distance - b.distance ||
          b.score - a.score ||
          // Cùng điểm: máy có giá đứng trước máy "Liên hệ"
          Number(b.doc.price !== 0) - Number(a.doc.price !== 0) ||
          (range ? (b.doc.price ?? 0) - (a.doc.price ?? 0) : 0) ||
          a.order - b.order,
      )
      .slice(0, limit)
      .map((h) => h.doc.item);
  };

  const tokens = fixTypos(docs, typed);
  const core = tokens.filter((t) => !FILLER.has(t));

  let items = run(tokens, 1);
  if (items.length === 0 && (core.length > 0 || range)) items = run(core, 1);
  if (items.length > 0) return { items, exact: true };

  return { items: core.length > 0 ? run(core, 1 / 3) : [], exact: false };
}
