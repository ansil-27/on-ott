import prisma from "@/lib/prisma";
import Link from "next/link";
import {
  MdOutlineStarPurple500,
  MdOutlineMovieFilter,
  MdArrowForward,
} from "react-icons/md";
import { TbLanguage } from "react-icons/tb";

// ── Types ─────────────────────────────────────────────────────────────────────

type Movie = Awaited<ReturnType<typeof getTopRatedMovies>>[number];

// ── Data fetching ─────────────────────────────────────────────────────────────

async function getTopRatedMovies(limit = 8) {
  return prisma.topRated.findMany({
    select: { id: true, title: true, image: true, rating: true, genre: true, language: true },
    orderBy: { rating: "desc" },
    take: limit,
  });
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getRatingColor(rating: number): string {
  if (rating >= 8.5) return "badge-success";
  if (rating >= 7) return "badge-warning";
  return "badge-error";
}

// ── Sub-components ────────────────────────────────────────────────────────────

function RankBadge({ rank }: { rank: number }) {
  return (
    <div className="absolute -top-1 -left-1 z-10 w-8 h-8 rounded-br-xl rounded-tl-xl bg-primary flex items-center justify-center shadow-lg">
      <span className="text-primary-content text-xs font-black">#{rank}</span>
    </div>
  );
}

function MovieCard({ movie, rank }: { movie: Movie; rank: number }) {
  const primaryGenre = movie.genre.split(",")[0]?.trim() ?? movie.genre;
  const ratingColor = getRatingColor(movie.rating);

  return (
    <div className="carousel-item w-48 sm:w-52 md:w-56 lg:w-60 flex-shrink snap-start">
      <Link
        href={`/top-rated/${movie.id}`}
        className="group relative flex flex-col w-full rounded-2xl overflow-hidden bg-base-100 border border-base-content/5 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-200"
      >
        {/* Poster */}
        <figure className="relative overflow-hidden">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Gradient overlay that fades in on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-base-300/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Rank badge */}
          <RankBadge rank={rank} />

          {/* Rating pill */}
          <div
            className={`absolute top-2 right-2 badge ${ratingColor} gap-1 px-2.5 py-3 text-xs font-bold shadow-lg border-0`}
          >
            <MdOutlineStarPurple500 size={12} />
            {movie.rating.toFixed(1)}
          </div>

          {/* Hover CTA */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <span className="btn btn-primary btn-sm w-full gap-1 text-xs">
              View Details <MdArrowForward size={14} />
            </span>
          </div>
        </figure>

        {/* Info */}
        <div className="p-3 flex flex-col gap-1.5 flex-1">
          <h3 className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {movie.title}
          </h3>

          <div className="flex items-center gap-1.5 flex-wrap mt-auto pt-1">
            <span className="inline-flex items-center gap-1 text-xs text-base-content/60">
              <MdOutlineMovieFilter size={12} className="text-primary/70 flex-shrink-0" />
              <span className="truncate max-w-[80px]">{primaryGenre}</span>
            </span>
            <span className="text-base-content/30">·</span>
            <span className="inline-flex items-center gap-1 text-xs text-base-content/60">
              <TbLanguage size={12} className="text-secondary/70 flex-shrink-0" />
              {movie.language}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function SeeMoreCard() {
  return (
    <div className="carousel-item w-48 sm:w-52 md:w-56 lg:w-60 flex-shrink-0 snap-start">
      <Link
        href="/featured/top-rated"
        className="group flex flex-col items-center justify-center w-full rounded-2xl border-2 border-dashed border-base-content/15 hover:border-primary/50 bg-base-100/50 hover:bg-base-200 transition-all duration-300 min-h-[280px] gap-4 p-6 focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {/* Animated circle */}
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors duration-300">
            <MdArrowForward
              size={26}
              className="text-primary group-hover:translate-x-0.5 transition-transform duration-300"
            />
          </div>
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full border-2 border-primary/30 group-hover:scale-125 group-hover:opacity-0 transition-all duration-500" />
        </div>

        <div className="text-center space-y-1">
          <p className="font-bold text-sm group-hover:text-primary transition-colors">
            See All
          </p>
          <p className="text-xs text-base-content/50">Top rated movies</p>
        </div>
      </Link>
    </div>
  );
}

// ── Page component ────────────────────────────────────────────────────────────

export default async function TopRatedCarousel() {
  const movies = await getTopRatedMovies();

  return (
    <section className="py-10 md:py-14">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-4 md:px-0">
        <div className="flex items-center gap-3">
          <div className="w-1 h-7 rounded-full bg-primary" />
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">Top Rated</h2>
        </div>

        <Link
          href="/featured/top-rated"
          className="btn btn-ghost btn-sm gap-1.5 text-primary hover:bg-primary/10"
        >
          View all <MdArrowForward size={16} />
        </Link>
      </div>

      {/* Carousel */}
      <div className="carousel carousel-center w-full gap-4 sm:gap-5 px-4 md:px-0 pb-4 overflow-x-auto snap-x snap-mandatory scrollbar-thin scrollbar-thumb-base-300 scrollbar-track-transparent">
        {movies.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} rank={i + 1} />
        ))}
        <SeeMoreCard />
      </div>
    </section>
  );
}