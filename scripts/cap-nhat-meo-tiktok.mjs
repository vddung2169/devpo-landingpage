#!/usr/bin/env node
/**
 * Cập nhật mục "Mẹo iPhone iPad" từ kênh TikTok @meohay.devpo (trước đây @duc_dung2169).
 *
 * TikTok không có API công khai để liệt kê video của một kênh, nên danh sách
 * link được giữ tay trong data/meo-iphone-links.json. Script này đọc từng link,
 * lấy mô tả + lượt xem + ảnh bìa từ trang video, tải ảnh bìa về
 * public/meo-iphone/<id>.jpg (link ảnh của TikTok hết hạn sau vài ngày nên
 * phải lưu về máy) và ghi kết quả ra data/meo-iphone-videos.json.
 *
 * Cách dùng:
 *   node scripts/cap-nhat-meo-tiktok.mjs                 # làm mới toàn bộ
 *   node scripts/cap-nhat-meo-tiktok.mjs <link> [<link>] # thêm video mới rồi làm mới
 *
 * Link rút gọn kiểu https://vt.tiktok.com/... cũng dùng được.
 */
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LINKS_FILE = path.join(ROOT, "data/meo-iphone-links.json");
// Sửa tay cho video mà mô tả không hợp làm tiêu đề, hoặc tự xếp nhầm nhóm:
// { "<id>": "Tiêu đề" } hoặc { "<id>": { "title": "...", "category": "android" } }
const TITLES_FILE = path.join(ROOT, "data/meo-iphone-tieu-de.json");
const OUT_FILE = path.join(ROOT, "data/meo-iphone-videos.json");
const COVER_DIR = path.join(ROOT, "public/meo-iphone");
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Đổi link rút gọn vt.tiktok.com thành link /video/<id> đầy đủ. */
async function resolveUrl(url) {
  if (/\/video\/\d+/.test(url)) return url.split("?")[0];
  const res = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow" });
  const finalUrl = res.url.split("?")[0];
  if (!/\/video\/\d+/.test(finalUrl)) throw new Error(`Không đọc được link video: ${url}`);
  return finalUrl;
}

async function fetchVideo(url) {
  const res = await fetch(url, { headers: { "user-agent": UA, "accept-language": "vi-VN,vi;q=0.9" } });
  const html = await res.text();
  const m = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error(`TikTok không trả dữ liệu cho ${url} (có thể bị chặn tạm, thử lại sau)`);
  const item = JSON.parse(m[1]).__DEFAULT_SCOPE__?.["webapp.video-detail"]?.itemInfo?.itemStruct;
  if (!item) throw new Error(`Video không còn hoặc đang ẩn: ${url}`);
  return item;
}

/** Tiêu đề ngắn = câu mở đầu của mô tả, bỏ hashtag và lời kêu gọi phía sau. */
function makeTitle(desc) {
  const head = desc.split(/📌|📍|#/)[0];
  // Emoji cũng coi như dấu ngắt câu; ghép câu cho tới khi đủ ý (≥ 25 ký tự)
  const sentences = head
    .split(/(?<=[?!.])\s+|\p{Extended_Pictographic}+️?/u)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  let title = "";
  for (const s of sentences) {
    title = title ? `${title} ${s}` : s;
    if (title.length >= 25) break;
  }
  return title.length > 90 ? `${title.slice(0, 88).trim()}…` : title;
}

function makeCategory(item) {
  const tags = (item.textExtra ?? []).map((t) => (t.hashtagName ?? "").toLowerCase());
  const text = `${item.desc} ${tags.join(" ")}`.toLowerCase();
  if (tags.some((t) => t.includes("ipad")) || /\bipad\b/.test(item.desc.toLowerCase().split("📍")[0]))
    return "ipad";
  if (/lừa đảo|canhgiac|bẫy|xác minh apple id/.test(text)) return "canh-giac";
  if (/mua [^.?!]*cũ|muaiphone|iphonecu|bypass/.test(text)) return "mua-may-cu";
  if (/android|samsung|xiaomi|oppo|vivo/.test(text)) return "android";
  return "iphone";
}

const fixedTitle = (v) => (typeof v === "string" ? v : v?.title);

async function main() {
  const links = JSON.parse(await readFile(LINKS_FILE, "utf8"));
  const titles = await readFile(TITLES_FILE, "utf8").then(JSON.parse).catch(() => ({}));
  for (const arg of process.argv.slice(2)) {
    const full = await resolveUrl(arg);
    if (!links.includes(full)) links.unshift(full);
  }
  await writeFile(LINKS_FILE, `${JSON.stringify(links, null, 2)}\n`);
  await mkdir(COVER_DIR, { recursive: true });

  // Video lỗi lần này thì giữ bản cũ, không để mất khỏi trang
  const previous = await readFile(OUT_FILE, "utf8").then(JSON.parse).catch(() => []);
  const videos = [];
  for (const url of links) {
    try {
      // TikTok đôi khi trả trang rỗng: thử lại vài lần trước khi bỏ qua
      let item;
      for (let attempt = 1; ; attempt++) {
        try {
          item = await fetchVideo(url);
          break;
        } catch (err) {
          if (attempt >= 3) throw err;
          await sleep(2000 * attempt);
        }
      }
      // "cover" là ảnh bìa chủ kênh chọn (giống ảnh hiện trên trang kênh); "originCover" chỉ là khung hình gốc
      const coverUrl = item.video?.cover || item.video?.originCover;
      if (!coverUrl) throw new Error("Video không có ảnh bìa");
      const img = await fetch(coverUrl, { headers: { "user-agent": UA } });
      if (!img.ok) throw new Error(`Không tải được ảnh bìa (${img.status})`);
      // Ảnh bìa tự chọn thường là PNG, khung hình gốc là JPEG: đặt đuôi theo loại thật
      const type = img.headers.get("content-type") ?? "";
      const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg";
      for (const old of ["jpg", "png", "webp"]) await rm(path.join(COVER_DIR, `${item.id}.${old}`), { force: true });
      await writeFile(path.join(COVER_DIR, `${item.id}.${ext}`), Buffer.from(await img.arrayBuffer()));
      const coverPath = `/meo-iphone/${item.id}.${ext}`;
      videos.push({
        id: item.id,
        url,
        title: fixedTitle(titles[item.id]) ?? makeTitle(item.desc),
        description: item.desc.split("📍")[0].trim(),
        category: titles[item.id]?.category ?? makeCategory(item),
        cover: coverPath,
        views: Number(item.stats?.playCount ?? 0),
        duration: Number(item.video?.duration ?? 0),
        createdAt: new Date(Number(item.createTime) * 1000).toISOString(),
      });
      console.log(`✓ ${item.id}  ${makeTitle(item.desc)}`);
    } catch (err) {
      const old = previous.find((v) => v.url === url);
      if (old) videos.push(old);
      console.warn(`✗ ${url}\n  ${err.message}${old ? " (giữ dữ liệu cũ)" : ""}`);
    }
    await sleep(800); // tránh gọi dồn dập bị TikTok chặn
  }

  videos.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  await writeFile(OUT_FILE, `${JSON.stringify(videos, null, 2)}\n`);
  console.log(`\nĐã ghi ${videos.length}/${links.length} video vào data/meo-iphone-videos.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
