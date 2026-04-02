import Image from "next/image";
import Link from "next/link";
import { MdStar, MdTv } from "react-icons/md";

export type GridMovie = {
    id: number;
    title: string;
    image: string;
    rating: number;
    genre: string;
    language: string;
    platform: string;
    description: string;
};

export default function MovieGrid({
    movies,
    detailPath = "/movie",
}: {
    movies: GridMovie[];
    detailPath?: string;
}) {
    if (movies.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-base-content/40">
                <p className="text-lg font-medium">No movies found.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {movies.map((movie) => (
                <Link
                    key={movie.id}
                    href={`${detailPath}/${movie.id}`}
                    className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                >
                    <article className="flex flex-col h-full bg-base-200 rounded-2xl overflow-hidden border border-base-content/5 shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        {/* Poster */}
                        <div className="relative aspect-[2/3] overflow-hidden bg-base-300">
                            <Image
                                src={movie.image}
                                alt={`${movie.title} poster`}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-1.5 right-1.5 badge badge-warning badge-sm gap-0.5 py-2 px-1.5 text-xs font-bold shadow border-0">
                                <MdStar size={10} />
                                {movie.rating.toFixed(1)}
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex flex-col gap-1 p-3 flex-1">
                            <h2 className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
                                {movie.title}
                            </h2>
                            <span className="text-xs text-base-content/50 truncate">{movie.genre.split(",")[0]?.trim()}</span>
                            <p className="text-xs text-base-content/50 line-clamp-2 leading-relaxed hidden sm:block mt-0.5">
                                {movie.description}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-base-content/40 mt-auto pt-1">
                                <MdTv size={11} />
                                <span className="truncate">{movie.platform.split(",")[0]?.trim()}</span>
                            </div>
                        </div>
                    </article>
                </Link>
            ))}
        </div>
    );
}
