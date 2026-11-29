import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Genau die sechs Seiten: Start + Navigation (Model, Eiskunstlauf, Portfolio, Lehre, Kontakt)
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...NAV.map((n) => ({
      url: `${SITE_URL}${n.href}`,
      lastModified: now,
      changeFrequency: n.href === "/kontakt/" ? ("yearly" as const) : ("monthly" as const),
      priority: n.href === "/kontakt/" ? 0.6 : 0.8,
    })),
  ];
}
