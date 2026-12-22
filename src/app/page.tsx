import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDrink from "@/components/FeaturedDrink";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TornEdge from "@/components/TornEdge";
import GameSelector from "@/components/games/GameSelector";
import Reader from "@/components/mobile/Reader";
import Panel from "@/components/mobile/Panel";
import { getShopPhotos } from "@/data/photos";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* mobile: trượt ngang đổi trang · md+: xếp dọc như cũ (Panel = contents) */}
      <Reader>
        <Panel id="home">
          <Hero />
          <TornEdge />
        </Panel>
        <Panel id="featured-drink">
          <FeaturedDrink />
        </Panel>
        <Panel id="menu">
          <Menu />
        </Panel>
        <Panel id="gallery">
          <Gallery photos={getShopPhotos()} />
        </Panel>
        <Panel id="contact" tone="ink">
          <Contact />
          <TornEdge top="var(--paper)" bottom="var(--ink)" />
          <Footer />
        </Panel>
      </Reader>
      <GameSelector />
    </>
  );
}
