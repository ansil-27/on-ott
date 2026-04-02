import type { Metadata } from "next";
import TopRatedCarousel from "./components/TopRatedCarousel";
import TrendingNow from "./components/TrendingNow";
import Indian from "./components/IndianCards";

export const metadata: Metadata = {
  title: "onOTT — Discover the Best OTT Movies",
  description:
    "Find top-rated, trending, and Indian movies across Netflix, Prime Video, Disney+, Hotstar, and more.",
};

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6">
      <TopRatedCarousel />
      <TrendingNow />
      <Indian />
    </main>
  );
}
