import Navbar from "./components/Navbar";
import TopRatedCarousel from "./components/TopRatedCarousel";
import TrendingNow from "./components/TrendingNow";
import Indian from "./components/IndianCards";



function Home() {
  return (
    <div>
      <Navbar />
      <div className="p-6">
        <TopRatedCarousel />
        <TrendingNow />
        <Indian />
      </div>
    </div>
  )
}

export default Home


