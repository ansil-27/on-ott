import Link from "next/link";
import prisma from "@/lib/prisma";
import { TbLanguageHiragana } from "react-icons/tb";
import { PiTelevisionFill } from "react-icons/pi";
import { MdLocalFireDepartment } from "react-icons/md";
import Navbar from "@/app/components/Navbar";

export default async function TrendingNowPage() {
  const movies = await prisma.trendingNow.findMany({
    orderBy: { rating: "desc" },
    take: 50,
  });

  return (
    <div>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 flex items-center gap-3 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
          <MdLocalFireDepartment className="text-secondary" />
          Trending Now
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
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

        {movies.length === 0 && (
          <p className="text-center text-base-content/60 py-12">
            No trending movies found.
          </p>
        )}
      </div>
    </div>
  );
}