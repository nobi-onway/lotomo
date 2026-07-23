import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDrink from "@/components/FeaturedDrink";
// import About from "@/components/About"; // tạm ẩn phần Câu chuyện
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
        {/* <About /> tạm ẩn phần Câu chuyện */}
        <WaveDivider from="#f2ecdd" to="#1f7a3d" />
        <FeaturedDrink />
        <WaveDivider from="#1f7a3d" to="#f2ecdd" />
        <Menu />
        <Gallery />
        <Contact />
        <WaveDivider from="#f2ecdd" to="#16150f" />
      </main>
      <Footer />
      <GameSelector />
    </>
  );
}
