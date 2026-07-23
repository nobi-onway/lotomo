import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDrink from "@/components/FeaturedDrink";
// import About from "@/components/About"; // tạm ẩn phần Câu chuyện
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
        {/* <About /> tạm ẩn phần Câu chuyện */}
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
