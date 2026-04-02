import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import MovieGrid from "@/app/components/MovieGrid";
import Link from "next/link";
import { MdLocalFireDepartment, MdArrowBack } from "react-icons/md";

export const metadata: Metadata = {
  title: "Trending Now",
  description: "Discover what's trending on OTT platforms right now. Stay updated with the most popular movies.",
};

export default async function TrendingNowPage() {
  const movies = await prisma.trendingNow.findMany({ orderBy: { rating: "desc" }, take: 50 });
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-base-content/50 hover:text-secondary transition-colors mb-6">
        <MdArrowBack size={16} /> Back to Home
      </Link>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-10 rounded-full bg-secondary" />
        <h1 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-2">
          <MdLocalFireDepartment className="text-secondary" size={32} /> Trending Now
        </h1>
      </div>
      <MovieGrid movies={movies} detailPath="/trending" />
    </main>
  );
}