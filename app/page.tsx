import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import PainSection from "@/components/PainSection";
import Process from "@/components/Process";
import DifferentiatorSection from "@/components/DifferentiatorSection";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Ticker />
      <PainSection />
      <Process />
      <DifferentiatorSection />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}