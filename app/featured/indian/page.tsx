import prisma from "@/lib/prisma";
import { GiIndiaGate } from "react-icons/gi";
import IndianMoviesClient from "@/app/components/IndianMoviesClient";
import Navbar from "@/app/components/Navbar";

export default async function IndianMoviesPage() {
  const movies = await prisma.movie.findMany({
    where: {
      language: {
        in: ["Malayalam", "Hindi", "Tamil", "Kannada", "Telugu"],
      },
    },
    orderBy: { rating: "desc" },
    take: 50,
  });

  return (
    <div>
      <Navbar />
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 flex items-center gap-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        <GiIndiaGate className="text-primary" />
        Indian Movies
      </h1>

      <IndianMoviesClient movies={movies} />
    </div>
    </div>
  );
}