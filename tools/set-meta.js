/**
 * Menulis judul, deskripsi, dan Open Graph ke index.html berdasarkan js/data.js.
 * WhatsApp tidak menjalankan JavaScript saat membuat preview tautan,
 * jadi metadata harus tertulis langsung di HTML.
 * Jalankan dari folder proyek:  node tools/set-meta.js
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "js/data.js"), "utf8");
const data = vm.runInNewContext(source + "\nWEDDING_DATA;");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;")
  .replace(/</g, "&lt;").replace(/>/g, "&gt;");

const names = `${data.couple.groom.nickname} & ${data.couple.bride.nickname}`;
const date = new Intl.DateTimeFormat("id-ID", {
  day: "numeric", month: "long", year: "numeric", timeZone: data.site.timeZone
}).format(new Date(data.weddingDate));
const title = esc(`Undangan Pernikahan ${names}`);
const desc = esc(`${date}. ${data.texts.intro}`);
const url = data.site.url.replace(/\/+$/, "");
const image = esc(`${url}/${data.images.openGraph}`);

const block = `<!-- META:START (dibuat oleh tools/set-meta.js, jangan diedit manual) -->
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${esc(url)}/">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <!-- META:END -->`;

const file = path.join(root, "index.html");
const html = fs.readFileSync(file, "utf8");
const marker = /<!-- META:START[\s\S]*?<!-- META:END -->/;
if (!marker.test(html)) throw new Error("Penanda META tidak ditemukan di index.html");
fs.writeFileSync(file, html.replace(marker, () => block));
const og = path.join(root, data.images.openGraph);
if (!fs.existsSync(og)) console.warn("PERINGATAN: foto preview tidak ditemukan:", data.images.openGraph);
else if (fs.statSync(og).size > 300 * 1024) console.warn("PERINGATAN: foto preview di atas 300 KB, WhatsApp bisa tidak menampilkannya.");
if (/contoh-domain/.test(url)) console.warn("PERINGATAN: site.url di data.js masih alamat contoh.");
console.log("Metadata diperbarui:", `Undangan Pernikahan ${names}`);
