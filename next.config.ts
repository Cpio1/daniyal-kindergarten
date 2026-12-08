import type { NextConfig } from "next";

/**
 * Статический экспорт для GitHub Pages.
 *
 * BASE_PATH — подпапка, в которой открывается сайт:
 *  - GitHub Pages (project URL) https://cpio1.github.io/daniyal-kindergarten/ → "/daniyal-kindergarten"
 *  - собственный домен (https://example.kz/) → "" (пусто)
 * В GitHub Actions значение берётся автоматически из actions/configure-pages
 * (при подключении собственного домена оно само станет пустым).
 * Локально по умолчанию пусто: `npm run dev` открывается на http://localhost:3000/.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // /page → /page/index.html: GitHub Pages корректно отдаёт такие пути
  trailingSlash: true,
  poweredByHeader: false,
  // Делаем basePath доступным и в клиентском коде (пути к фото, видео, логотипу)
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // На GitHub Pages нет сервера оптимизации изображений
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
