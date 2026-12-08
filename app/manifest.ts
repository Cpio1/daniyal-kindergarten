import type { MetadataRoute } from "next";
import { withBasePath } from "@/lib/site";

// Статический экспорт: файл генерируется один раз при сборке
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "«Даниял» балабақшасы",
    short_name: "Даниял",
    start_url: withBasePath("/"),
    scope: withBasePath("/"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#77C9F4",
    icons: [{ src: withBasePath("/icon.svg"), sizes: "any", type: "image/svg+xml" }],
  };
}
