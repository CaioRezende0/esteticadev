import { About } from "./_components/About";
import { FinalCTA } from "./_components/FinalCTA";
import { Footer } from "./_components/Footer";
import { Hero } from "./_components/Hero";
import { Service } from "./_components/Service";
import { Testimonials } from "./_components/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Service />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
