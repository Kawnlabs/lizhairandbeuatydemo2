import AmbientParallax from "@/components/AmbientParallax";
import ArtDefs from "@/components/ArtDefs";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Treatments from "@/components/Treatments";
import Editorial from "@/components/Editorial";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import BookingBand from "@/components/BookingBand";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <Cursor />
      <BookingModal />
      <ArtDefs />
      <AmbientParallax />
      <Nav />
      <main id="top">
        <Hero />
        <Stats />
        <Treatments />
        <Editorial />
        <Reviews />
        <Gallery />
        <BookingBand />
        <Visit />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
