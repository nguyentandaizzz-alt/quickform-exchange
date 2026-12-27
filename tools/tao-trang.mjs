// Tạo file .html cho từng link gọn (/ten-app, /donate...) từ index.html, kèm tiêu đề và ảnh khi chia sẻ link.
// Chạy: node tools/tao-trang.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = "https://quickform.ap.vn";
const MARK = "<!-- tao-trang: file tự tạo từ index.html, đừng sửa tay -->";
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["products.js", "content.js", "i18n.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const { PRODUCTS, CONTENT, I18N } = ctx.window;
const vi = I18N.vi;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const base = fs.readFileSync(path.join(root, "index.html"), "utf8");

function page(file, url, title, desc, image, noindex) {
  let h = base;
  const set = (re, val) => { if (!re.test(h)) throw new Error("Không thấy " + re + " trong index.html"); h = h.replace(re, (_, a, b) => a + esc(val) + b); };
  set(/(<title>)[^<]*(<\/title>)/, title);
  set(/(property="og:title" content=")[^"]*(")/, title);
  if (desc) { set(/(name="description" content=")[^"]*(")/, desc); set(/(property="og:description" content=")[^"]*(")/, desc); }
  set(/(rel="canonical" href=")[^"]*(")/, SITE_URL + url);
  set(/(property="og:url" content=")[^"]*(")/, SITE_URL + url);
  if (image) set(/(property="og:image" content=")[^"]*(")/, SITE_URL + "/" + image);
  h = h.replace(/^<!doctype html>/i, (m) => m + "\n" + MARK);
  if (noindex) h = h.replace(/(\n\s*)<link rel="canonical"/, '$1<meta name="robots" content="noindex" />$&');
  const out = path.join(root, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, h);
  made.add(file);
}

const made = new Set();
const PAGES = { about: "nav.about", faq: "nav.faq", changelog: "nav.changelog", contact: "nav.contact", terms: "nav.terms", donate: "nav.donate" };
for (const p of PRODUCTS) {
  if (PAGES[p.id] || ["install", "index", "404", "img", "assets", "downloads", "tools", "tai"].includes(p.id)) throw new Error("id trùng tên trang: " + p.id);
  page(p.id + ".html", "/" + p.id, `${p.name} — QuickForm Exchange`, p.tagline, (p.images || [])[0] || p.icon);
  // Trang "Cảm ơn đã tải", Cloudflare đếm lượt xem trang này làm lượt tải
  for (const [url, end] of [[p.download, ""], [p.downloadMac, "-mac"]])
    if (url && url !== "#") page(`tai/${p.id}${end}.html`, `/tai/${p.id}${end}`, `Tải ${p.name}${end ? " cho Mac" : ""} — QuickForm Exchange`, p.tagline, (p.images || [])[0] || p.icon, true);
}
for (const [id, key] of Object.entries(PAGES)) page(id + ".html", "/" + id, `${vi[key]} — QuickForm Exchange`);
page("install/index.html", "/install", `${vi["nav.installGuide"]} — QuickForm Exchange`);
for (const ty of CONTENT.install.types) page(`install/${ty.id}.html`, "/install/" + ty.id, `${vi["nav.installGuide"]}: ${ty.name} — QuickForm Exchange`);
page("404.html", "/", "QuickForm Exchange");

// Xoá trang tự tạo của app đã bỏ hoặc đổi id
for (const dir of ["", "install", "tai"]) for (const n of fs.readdirSync(path.join(root, dir))) {
  const f = dir ? dir + "/" + n : n;
  if (n.endsWith(".html") && !made.has(f) && fs.readFileSync(path.join(root, f), "utf8").includes(MARK)) fs.rmSync(path.join(root, f));
}
console.log([...made].join("\n"));
