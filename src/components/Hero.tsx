import Image from "next/image";
import Logo from "./Logo";
import { address } from "@/data/contact";
import { openingHours } from "@/data/hours";
import { orderLink } from "@/data/order";

const drinks = [
  { name: "Matcha Latte", image: "/menu/matcha-latte.webp" },
  { name: "Tiramisu Matcha", image: "/menu/tiramisu-matcha.webp" },
  { name: "Houjicha Latte", image: "/menu/houjicha-latte.webp" },
  { name: "Ô Lông Nhài Sữa", image: "/menu/o-long-nhai-sua.webp" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-full items-center overflow-hidden bg-paper pb-10 pt-10 md:min-h-screen md:pb-16 md:pt-28"
    >
      {/* chấm in halftone trên nền giấy */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(var(--ink) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-9 px-6 md:grid-cols-2 md:gap-14 lg:gap-20">
        <div>
          <h1 className="text-logo">
            <Logo className="w-full max-w-[34rem]" />
          </h1>
          <p className="mt-6 font-baloo text-2xl font-bold leading-snug text-ink md:mt-10 md:text-4xl">
            Matcha và trà đặc sản
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <a
              href="#menu"
              className="border-2 border-ink bg-ink px-5 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors duration-200 hover:border-matcha hover:bg-matcha md:px-7 md:text-sm"
            >
              Xem menu
            </a>
            <a
              href={orderLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-ink px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-orange-accent md:px-7 md:text-sm"
            >
              {orderLink.label}
            </a>
          </div>
          <p className="mt-6 text-[15px] leading-relaxed text-ink/70 md:mt-8">
            {address}
            <br />
            {openingHours.label} mỗi ngày
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-4 md:gap-6">
          {drinks.map((d) => (
            <li
              key={d.name}
              className="sticker-shadow border-2 border-ink bg-white"
            >
              <Image
                src={d.image}
                alt={d.name}
                width={900}
                height={900}
                loading="eager"
                sizes="(max-width: 767px) 50vw, 300px"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
