"use client";

import Link from "next/link";
import { useState } from "react";
import { TbLanguageHiragana } from "react-icons/tb";
import { PiTelevisionFill } from "react-icons/pi";

const LANGUAGES = ["All", "Malayalam","Tamil", "Telugu",  "Kannada", "Hindi"];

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

  const filtered =
    selected === "All" ? movies : movies.filter((m) => m.language === selected);

  return (
    <>
      {/* Language filter pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            onClick={() => setSelected(lang)}
            className={`badge px-4 py-3 text-xs font-semibold cursor-pointer transition-all duration-200 border ${
              selected === lang
                ? "badge-primary border-primary"
                : "badge-outline border-base-content/20 hover:border-primary/50 hover:text-primary"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-base-content/50 mb-4">
        Showing {filtered.length} movie{filtered.length !== 1 ? "s" : ""}
        {selected !== "All" ? ` in ${selected}` : ""}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((movie) => (
          <Link href={`/movie/${movie.id}`} key={movie.id} className="block">
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 group">
              <figure className="relative h-48 overflow-hidden">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 badge badge-warning gap-1 text-lg py-3 px-3">
                  ⭐ {movie.rating}
                </div>
              </figure>

              <div className="card-body">
                <h2 className="card-title line-clamp-1">{movie.title}</h2>
                <div className="badge badge-ghost mb-2">{movie.genre}</div>
                <p className="text-sm text-base-content/70 line-clamp-2 mb-3">
                  {movie.description}
                </p>
                <div className="flex flex-col gap-2 text-sm text-base-content/80">
                  <div className="flex items-center gap-2">
                    <TbLanguageHiragana className="text-lg" />
                    <span>{movie.language}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <PiTelevisionFill className="text-lg" />
                    <span>Watch on: {movie.platform}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-base-content/60 py-12">
          No {selected} movies found.
        </p>
      )}
    </>
  );
}