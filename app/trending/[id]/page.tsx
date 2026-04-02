import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/app/components/BackButton";
import {
  MdOutlineLocalMovies, MdStar, MdLanguage,
  MdPeople, MdMovieFilter, MdTv,
} from "react-icons/md";
import { TbUsers } from "react-icons/tb";

async function getMovie(id: number) {
  const movie = await prisma.trendingNow.findUnique({ where: { id } });
  if (!movie) notFound();
  return movie;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const movie = await prisma.trendingNow.findUnique({
    where: { id: Number(id) },
    select: { title: true, description: true, image: true },
  });
  if (!movie) return { title: "Movie Not Found" };
  return {
    title: movie.title,
    description: movie.description,
    openGraph: {
      title: `${movie.title} | onOTT`,
      description: movie.description,
      images: [{ url: movie.image, width: 500, height: 750, alt: movie.title }],
    },
    twitter: { card: "summary_large_image", title: movie.title, description: movie.description },
  };
}

function RatingBadge({ rating }: { rating: number }) {
  const color = rating >= 8.5 ? "badge-success" : rating >= 7 ? "badge-warning" : "badge-error";
  return (
    <span className={`badge ${color} gap-1 px-3 py-3 text-xs font-bold border-0 shadow`}>
      <MdStar size={12} />{rating.toFixed(1)} / 10
    </span>
  );
}

export default async function TrendingMoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await getMovie(Number(id));
  const genres = movie.genre.split(",").map((g) => g.trim());
  const cast = movie.cast.split(",").map((c) => c.trim());
  const crew = movie.crew.split(",").map((c) => c.trim());
  const platforms = movie.platform.split(",").map((p) => p.trim());

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: movie.title,
    description: movie.description,
    image: movie.image,
    inLanguage: movie.language,
    genre: genres,
  };

  return (
    <main className="min-h-screen bg-base-200 py-10 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="w-full max-w-3xl mx-auto mb-5"><BackButton /></div>
      <div className="card bg-base-100 shadow-xl rounded-3xl overflow-hidden w-full max-w-3xl mx-auto border border-base-content/5">
        <div className="flex flex-col sm:flex-row">
          <div className="sm:w-44 md:w-52 shrink-0">
            <div className="relative w-full h-56 sm:h-full min-h-[280px]">
              <Image src={movie.image} alt={`${movie.title} poster`} fill className="object-cover" sizes="(max-width: 640px) 100vw, 208px" priority />
            </div>
          </div>
          <div className="flex flex-col justify-between p-5 md:p-6 flex-1 gap-4">
            <div className="flex flex-wrap gap-1.5">
              {genres.map((g) => <span key={g} className="badge badge-outline badge-sm px-2.5 py-1.5 text-xs">{g}</span>)}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight">{movie.title}</h1>
              <p className="text-sm text-base-content/60 mt-2 line-clamp-3 leading-relaxed">{movie.description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-base-content/8">
              <RatingBadge rating={movie.rating} />
              <span className="flex items-center gap-1 text-sm text-base-content/50">
                <MdLanguage size={14} className="text-secondary" />{movie.language}
              </span>
              {platforms.map((p) => (
                <span key={p} className="badge badge-secondary badge-outline badge-sm gap-1 px-2.5 py-2 font-medium">
                  <MdTv size={11} /> {p}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="divider mx-6 my-0" />
        <div className="px-6 pb-6 space-y-5">
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-base-content/35 flex items-center gap-1.5">
              <MdOutlineLocalMovies size={13} className="text-secondary" /> Overview
            </h2>
            <p className="text-sm text-base-content/75 leading-relaxed">{movie.description}</p>
          </div>
          <div className="divider my-0" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-base-content/35 flex items-center gap-1.5">
                <MdPeople size={13} className="text-secondary" /> Cast
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {cast.map((name) => <span key={name} className="badge badge-ghost text-xs px-2.5 py-2">{name}</span>)}
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-base-content/35 flex items-center gap-1.5">
                <TbUsers size={13} className="text-secondary" /> Crew
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {crew.map((name) => <span key={name} className="badge badge-ghost text-xs px-2.5 py-2">{name}</span>)}
              </div>
            </div>
          </div>
          <div className="divider my-0" />
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-base-content/35 flex items-center gap-1.5">
              <MdMovieFilter size={13} className="text-secondary" /> Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: MdLanguage, label: "Language", value: movie.language },
                { icon: MdTv, label: "Platform", value: movie.platform },
                { icon: MdOutlineLocalMovies, label: "Genre", value: movie.genre },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-base-200 rounded-xl px-4 py-3 flex flex-col gap-0.5">
                  <span className="text-xs text-base-content/40 flex items-center gap-1"><Icon size={11} /> {label}</span>
                  <span className="text-sm font-semibold text-base-content/80 truncate">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-2">
            <Link href="/featured/trending-now" className="btn btn-outline btn-sm gap-1.5">Browse More Trending Movies</Link>
          </div>
        </div>
      </div>
    </main>
  );
}