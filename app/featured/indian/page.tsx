import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { GiIndiaGate } from "react-icons/gi";
import { MdArrowBack } from "react-icons/md";
import IndianMoviesClient from "@/app/components/IndianMoviesClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Indian Movies",
  description: "Browse the best Indian OTT movies in Malayalam, Hindi, Tamil, Telugu, and Kannada languages.",
};

export default async function IndianMoviesPage() {
  const movies = await prisma.movie.findMany({
    where: { language: { in: ["Malayalam", "Hindi", "Tamil", "Kannada", "Telugu"] } },
    orderBy: { rating: "desc" },
    take: 50,
  });
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-base-content/50 hover:text-primary transition-colors mb-6">
        <MdArrowBack size={16} /> Back to Home
      </Link>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-10 rounded-full bg-accent" />
        <h1 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-2">
          <GiIndiaGate className="text-accent" size={32} /> Indian Movies
        </h1>
      </div>
      <IndianMoviesClient movies={movies} />
    </main>
  );
}