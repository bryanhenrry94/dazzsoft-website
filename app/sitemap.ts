import type { MetadataRoute } from "next";
import { services } from "@/lib/data/services";
import { soluciones } from "@/lib/data/soluciones";
import { casos } from "@/lib/data/casos";
import { blogPosts } from "@/lib/data/blog";

const base = "https://www.dazzsoft.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/productos`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/econtia`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/efirmex`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ai-office`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/servicios`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${base}/servicios/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/soluciones`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...soluciones
      .filter((s) => !s.href)
      .map((s) => ({
        url: `${base}/soluciones/${s.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    { url: `${base}/casos-de-exito`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...casos.map((c) => ({
      url: `${base}/casos-de-exito/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...blogPosts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${base}/nosotros`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/nosotros/sobre-dazzsoft`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/nosotros/metodologia`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/nosotros/alianzas-tecnologicas`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/nosotros/tecnologias`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/contacto`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
