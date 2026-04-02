import prisma from "@/lib/prisma";
import MovieGrid from "@/app/components/MovieGrid";
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";

type Props = { language: string; displayName: string };

export default async function LanguagePageContent({ language, displayName }: Props) {
    const movies = await prisma.movie.findMany({
        where: { language },
        orderBy: { rating: "desc" },
        take: 50,
    });

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-base-content/50 hover:text-primary transition-colors mb-6">
                <MdArrowBack size={16} /> Back to Home
            </Link>
            <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-10 rounded-full bg-primary" />
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">{displayName} Movies</h1>
            </div>
            <MovieGrid movies={movies} detailPath="/movie" />
        </main>
    );
}
