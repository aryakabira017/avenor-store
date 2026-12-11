
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedCollections from "./components/FeaturedCollections";
import BestSellers from "./components/BestSellers";
import BrandPhilosophy from "./components/BrandPhilosophy";
import NewArrivals from "./components/NewArrivals";
import EditorialBanner from "./components/EditorialBanner";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Header />
      <Hero />
      <FeaturedCollections />
      <BestSellers />
      <BrandPhilosophy />
      <NewArrivals />
      <EditorialBanner />
      <Newsletter />
      <Footer />
    </main>
  );
}
