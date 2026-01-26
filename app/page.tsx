import HeroCanvas from "@/components/HeroCanvas";
import MenuGrid from "@/components/MenuGrid";
import EventsTicker from "@/components/EventsTicker";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import LocationFooter from "@/components/LocationFooter";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-red">
      <Loader />
      <HeroCanvas />

      {/* Placeholder Content Sections */}
      <MenuGrid />

      <EventsTicker />
      <TestimonialCarousel />
      <LocationFooter />
    </main>
  );
}
