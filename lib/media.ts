import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { withBasePath } from "./site";

/**
 * Сканирует public/images во время сборки и возвращает только реально
 * существующие файлы — поэтому на сайте никогда не будет «битых» картинок.
 * Для фото определяются реальные размеры, чтобы сохранять пропорции.
 */

const IMAGE_EXT = ["webp", "avif", "png", "jpg", "jpeg"];
const VIDEO_EXT = ["mp4", "webm"];
const RESERVED = ["main-page", "main-page2", "logo"];

export type Photo = { src: string; width: number; height: number };
export type Media = ({ type: "image" } & Photo) | { type: "video"; src: string; sources: string[] };

export type SiteMedia = {
  logo: string | null;
  hero: Photo | null;
  secondary: Media | null;
  gallery: Photo[];
};

const DIR = path.join(process.cwd(), "public", "images");

function listFiles(): string[] {
  try {
    return fs.readdirSync(DIR).filter((f) => !f.startsWith("."));
  } catch {
    return [];
  }
}

const splitName = (f: string) => {
  const i = f.lastIndexOf(".");
  return i < 0 ? [f, ""] : [f.slice(0, i), f.slice(i + 1).toLowerCase()];
};

/** Ищет файл base.ext (без учёта регистра), возвращает настоящее имя файла. */
function find(files: string[], base: string, exts: string[]): string | null {
  for (const ext of exts) {
    const hit = files.find((f) => {
      const [b, e] = splitName(f);
      return b.toLowerCase() === base && e === ext;
    });
    if (hit) return hit;
  }
  return null;
}

/** Читает ширину/высоту из заголовка PNG, JPEG или WebP без сторонних библиотек. */
function readSize(buf: Buffer): { width: number; height: number } | null {
  // PNG
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let o = 2;
    let orientation = 1;
    let size: { width: number; height: number } | null = null;
    while (o + 9 < buf.length) {
      if (buf[o] !== 0xff) { o++; continue; }
      const marker = buf[o + 1];
      const len = buf.readUInt16BE(o + 2);
      // EXIF orientation (APP1)
      if (marker === 0xe1 && buf.toString("ascii", o + 4, o + 8) === "Exif") {
        const t = o + 10;
        const le = buf.toString("ascii", t, t + 2) === "II";
        const u16 = (p: number) => (le ? buf.readUInt16LE(p) : buf.readUInt16BE(p));
        const u32 = (p: number) => (le ? buf.readUInt32LE(p) : buf.readUInt32BE(p));
        const ifd = t + u32(t + 4);
        const n = u16(ifd);
        for (let i = 0; i < n; i++) {
          const e = ifd + 2 + i * 12;
          if (u16(e) === 0x0112) orientation = u16(e + 8);
        }
      }
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        size = { height: buf.readUInt16BE(o + 5), width: buf.readUInt16BE(o + 7) };
        break;
      }
      o += 2 + len;
    }
    if (size && orientation >= 5) return { width: size.height, height: size.width };
    return size;
  }
  // WebP
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }
  return null;
}

function toPhoto(file: string): (Photo & { hash: string }) | null {
  try {
    const buf = fs.readFileSync(path.join(DIR, file));
    const size = readSize(buf);
    if (!size || !size.width || !size.height) return null;
    return {
      src: withBasePath(`/images/${file}`),
      ...size,
      hash: crypto.createHash("md5").update(buf).digest("hex"),
    };
  } catch {
    return null;
  }
}

const strip = ({ src, width, height }: Photo): Photo => ({ src, width, height });

export function getSiteMedia(): SiteMedia {
  const files = listFiles();

  const heroFile = find(files, "main-page", IMAGE_EXT);
  const hero = heroFile ? toPhoto(heroFile) : null;

  const videos = VIDEO_EXT.map((e) => find(files, "main-page2", [e])).filter((f): f is string => !!f);
  const secondImgFile = find(files, "main-page2", IMAGE_EXT);
  const secondImg = secondImgFile ? toPhoto(secondImgFile) : null;

  const secondary: Media | null = videos.length
    ? { type: "video", src: withBasePath(`/images/${videos[0]}`), sources: videos.map((v) => withBasePath(`/images/${v}`)) }
    : secondImg
      ? { type: "image", ...strip(secondImg) }
      : null;

  // Все остальные фото → галерея (натуральная сортировка, без дублей по содержимому)
  const seen = new Set<string>([hero?.hash, secondImg?.hash].filter((h): h is string => !!h));
  const gallery = files
    .filter((f) => {
      const [base, ext] = splitName(f);
      return IMAGE_EXT.includes(ext) && !RESERVED.includes(base.toLowerCase());
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
    .map(toPhoto)
    .filter((p): p is Photo & { hash: string } => {
      if (!p || seen.has(p.hash)) return false;
      seen.add(p.hash);
      return true;
    })
    .map(strip);

  const logoFile = find(files, "logo", ["png", "svg", "webp"]);

  return {
    logo: logoFile ? withBasePath(`/images/${logoFile}`) : null,
    hero: hero ? strip(hero) : null,
    secondary,
    gallery,
  };
}
