import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDrink from "@/components/FeaturedDrink";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import GameSelector from "@/components/games/GameSelector";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WaveDivider from="#026b33" to="#faf9f6" />
        <About />
        <WaveDivider from="#faf9f6" to="#026b33" />
        <FeaturedDrink />
        <WaveDivider from="#026b33" to="#f5f0e8" />
        <Menu />
        <WaveDivider from="#f5f0e8" to="#faf9f6" />
        <Gallery />
        <WaveDivider from="#faf9f6" to="#f5f0e8" />
        <Contact />
        <WaveDivider from="#f5f0e8" to="#026b33" />
      </main>
      <Footer />
      <GameSelector />
    </>
  );
}
