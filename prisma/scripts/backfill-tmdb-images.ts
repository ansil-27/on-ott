import "dotenv/config";
import { PrismaClient } from "../../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { getPosterUrl } from "../../lib/tmdb";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function backfillModel<T extends { id: number; title: string; image: string; language?: string }>(
    items: T[],
    updateFn: (id: number, image: string) => Promise<void>,
    modelName: string
) {
    console.log(`\n[${modelName}] ${items.length} records to check...`);
    let updated = 0;
    for (const item of items) {
        // Skip only if the image is a REAL TMDB poster path.
        // Real paths look like: /AbC12xYz9.jpg (short alphanumeric hash, no hyphens/underscores in filename)
        // Fake placeholder paths look like: /kennedy-poster.jpg (human-readable, contains hyphens)
        const isRealTmdbPoster =
            item.image.startsWith("https://image.tmdb.org") &&
            /\/[A-Za-z0-9]{10,}\.jpg$/.test(item.image);
        if (isRealTmdbPoster) {
            process.stdout.write(`  ↳ skip: ${item.title}\n`);
            continue;
        }
        const url = await getPosterUrl(item.title, item.language);
        if (url) {
            await updateFn(item.id, url);
            console.log(`  ✅ ${item.title}`);
            updated++;
        } else {
            console.log(`  ⚠  No poster found: ${item.title}`);
        }
        await delay(260); // respect TMDB rate-limit (~40 req/s)
    }
    console.log(`[${modelName}] Done — ${updated}/${items.length} updated.\n`);
}

async function main() {
    console.log("🎬 TMDB Image Backfill — started");

    const [movies, topRated, trending] = await Promise.all([
        prisma.movie.findMany({ select: { id: true, title: true, image: true, language: true } }),
        prisma.topRated.findMany({ select: { id: true, title: true, image: true, language: true } }),
        prisma.trendingNow.findMany({ select: { id: true, title: true, image: true, language: true } }),
    ]);

    await backfillModel(
        movies,
        (id, image) => prisma.movie.update({ where: { id }, data: { image } }).then(() => { }),
        "Movie"
    );
    await backfillModel(
        topRated,
        (id, image) => prisma.topRated.update({ where: { id }, data: { image } }).then(() => { }),
        "TopRated"
    );
    await backfillModel(
        trending,
        (id, image) => prisma.trendingNow.update({ where: { id }, data: { image } }).then(() => { }),
        "TrendingNow"
    );

    console.log("✅ Backfill complete!");
    await prisma.$disconnect();
}

main().catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
