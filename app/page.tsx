import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Services from "@/components/Services";
import VideoCarousel from "@/components/VideoCarousel";
import Achievements from "@/components/Achievements";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Brands />
        <Services />
        <VideoCarousel />
        <Achievements />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
