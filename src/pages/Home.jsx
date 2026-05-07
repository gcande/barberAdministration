import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Booking from "../components/Booking";
import Team from "../components/Team";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { useLandingContent } from "../hooks/useLandingContent";

export default function Home() {
  const { content } = useLandingContent();

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero content={content.hero} />
      <Services services={content.services} />
      <Team barbers={content.team} />
      <Pricing priceList={content.pricing} />
      <Booking services={content.services} barbers={content.team} />
      <Testimonials testimonials={content.testimonials} />
      <Footer content={content.footer} />
    </main>
  );
}
