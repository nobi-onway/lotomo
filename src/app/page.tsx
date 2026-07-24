import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDrink from "@/components/FeaturedDrink";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TornEdge from "@/components/TornEdge";
import GameSelector from "@/components/games/GameSelector";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TornEdge />
        <FeaturedDrink />
        <Menu />
        <Gallery />
        <Contact />
        <TornEdge top="var(--paper)" bottom="var(--ink)" />
      </main>
      <Footer />
      <GameSelector />
    </>
  );
}
