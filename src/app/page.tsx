import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDrink from "@/components/FeaturedDrink";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import TornEdge from "@/components/TornEdge";
import GameSelector from "@/components/games/GameSelector";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TornEdge />
        <About />
        <WaveDivider from="#f2ecdd" to="#026b33" />
        <FeaturedDrink />
        <WaveDivider from="#026b33" to="#f2ecdd" />
        <Menu />
        <Gallery />
        <Contact />
        <WaveDivider from="#f2ecdd" to="#026b33" />
      </main>
      <Footer />
      <GameSelector />
    </>
  );
}
