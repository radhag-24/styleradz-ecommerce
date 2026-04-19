
import Navbar from "./Navbar";
import VideoScroller from "./VideoScroller";
import Hero from "./Hero";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Features from "./Features";
import OfferBanner from "./OfferBanner";
import Trending from "./Trending";
import Footer from "./Footer";

function HomePage() {
  return (
    <div>
      <Navbar />
      <VideoScroller />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Features />
      <OfferBanner />
      <Trending />
      <Footer />
    </div>
  );
}

export default HomePage;