import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import Values from "@/components/sections/Values";
import Industries from "@/components/sections/Industries";
import Leadership from "@/components/sections/Leadership";
import FounderNote from "@/components/sections/FounderNote";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Values />
        <Industries />
        <Leadership />
        <FounderNote />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
