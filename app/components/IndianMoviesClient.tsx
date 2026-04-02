"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { MdStar, MdTv } from "react-icons/md";

const LANGUAGES = ["All", "Malayalam", "Tamil", "Telugu", "Kannada", "Hindi"];

type Movie = {
  id: number;
  title: string;
  image: string;
  rating: number;
  genre: string;
  description: string;
  language: string;
  platform: string;
};

export default function IndianMoviesClient({ movies }: { movies: Movie[] }) {
  const [selected, setSelected] = useState("All");
  const filtered = selected === "All" ? movies : movies.filter((m) => m.language === selected);

  return (
    <>
      {/* Language filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            onClick={() => setSelected(lang)}
            className={`badge px-4 py-3 text-xs font-semibold cursor-pointer transition-all duration-200 border ${selected === lang
                ? "badge-primary border-primary"
                : "badge-outline border-base-content/20 hover:border-primary/50 hover:text-primary"
              }`}
          >
            {lang}
          </button>
        ))}
      </div>

      <p className="text-sm text-base-content/50 mb-6">
        Showing {filtered.length} movie{filtered.length !== 1 ? "s" : ""}
        {selected !== "All" ? ` in ${selected}` : ""}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {filtered.map((movie) => (
          <Link key={movie.id} href={`/movie/${movie.id}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl">
            <article className="flex flex-col h-full bg-base-200 rounded-2xl overflow-hidden border border-base-content/5 shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative aspect-[2/3] overflow-hidden bg-base-300">
                <Image
                  src={movie.image}
                  alt={`${movie.title} poster`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-1.5 right-1.5 badge badge-warning badge-sm gap-0.5 py-2 px-1.5 text-xs font-bold shadow border-0">
                  <MdStar size={10} />{movie.rating.toFixed(1)}
                </div>
              </div>
              <div className="flex flex-col gap-1 p-3 flex-1">
                <h2 className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">{movie.title}</h2>
                <span className="text-xs text-base-content/50 truncate">{movie.genre.split(",")[0]?.trim()}</span>
                <div className="flex items-center gap-1 text-xs text-base-content/40 mt-auto pt-1">
                  <MdTv size={11} /><span className="truncate">{movie.platform.split(",")[0]?.trim()}</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-base-content/60 py-12">No {selected} movies found.</p>
      )}
    </>
  );
}