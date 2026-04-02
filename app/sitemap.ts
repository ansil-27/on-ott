import type { MetadataRoute } from "next";
import prisma from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://onott.vercel.app";

    const [movies, topRated, trending] = await Promise.all([
        prisma.movie.findMany({ select: { id: true } }),
        prisma.topRated.findMany({ select: { id: true } }),
        prisma.trendingNow.findMany({ select: { id: true } }),
    ]);

    const staticPages: MetadataRoute.Sitemap = [
        { url: `${BASE}/`, changeFrequency: "daily", priority: 1.0 },
        { url: `${BASE}/featured/indian`, changeFrequency: "weekly", priority: 0.9 },
        { url: `${BASE}/featured/top-rated`, changeFrequency: "weekly", priority: 0.9 },
        { url: `${BASE}/featured/trending-now`, changeFrequency: "daily", priority: 0.9 },
        ...["malayalam", "hindi", "tamil", "telugu", "kannada", "english", "korean", "japanese", "bengali", "gujarati", "marathi", "spanish"].map(
            (lang) => ({ url: `${BASE}/language/${lang}`, changeFrequency: "weekly" as const, priority: 0.7 })
        ),
    ];

    return [
        ...staticPages,
        ...movies.map((m) => ({ url: `${BASE}/movie/${m.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
        ...topRated.map((m) => ({ url: `${BASE}/top-rated/${m.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
        ...trending.map((m) => ({ url: `${BASE}/trending/${m.id}`, changeFrequency: "daily" as const, priority: 0.9 })),
    ];
}
