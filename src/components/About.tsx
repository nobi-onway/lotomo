"use client";

import { Reveal, StaggerParent, StaggerItem, fadeUp, motion } from "./Motion";
import { DoodleLeaf } from "./icons/Doodle";

const stats = [
  { n: "100%", label: "Matcha Uji, Kyoto" },
  { n: "20+", label: "Công thức độc quyền" },
  { n: "Thủ công", label: "Từng ly trà" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6">
        {/* ── FOLIO HEADER ─────────────────────────────────── */}
        <Reveal>
          <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-ink/50">
            <span>Trang 04 · Câu chuyện</span>
            <span className="hidden sm:inline">Lơ Tơ Mơ · Số 00</span>
            <span>Chuyên mục · Phóng sự</span>
          </div>
          <div className="h-[3px] bg-ink mt-[3px]" />
        </Reveal>

        {/* ── FEATURE HEAD ─────────────────────────────────── */}
        <Reveal className="mt-8">
          <p className="font-mono uppercase tracking-[0.25em] text-orange-accent text-xs mb-3">
            Câu chuyện Lơ Tơ Mơ
          </p>
          <h2 className="font-baloo font-extrabold text-4xl md:text-6xl text-ink leading-[0.98] max-w-4xl">
            Từ Uji đến vỉa hè Thủ Đức
          </h2>
          <p className="font-itim italic text-lg md:text-xl text-ink/70 mt-4 max-w-2xl">
            Chuyện những người mang matcha nguyên chất ra khỏi phòng trà, đặt
            vào nhịp sống thường ngày của phố.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink/45 mt-4">
            Bài: Ban biên tập <span className="text-ink/25">·</span> Ảnh: Lơ Tơ
            Mơ
          </p>
        </Reveal>

        <div className="h-px bg-ink/20 mt-6" />

        {/* ── ARTICLE COLUMNS ──────────────────────────────── */}
        <StaggerParent className="mt-8 grid gap-6 md:grid-cols-3 md:gap-0">
          {/* column 1 — drop cap lead */}
          <StaggerItem variants={fadeUp} className="md:pr-7">
            <p className="text-[15px] leading-relaxed text-ink/75 text-justify hyphens-auto first-letter:float-left first-letter:font-baloo first-letter:font-extrabold first-letter:text-6xl first-letter:leading-[0.7] first-letter:pr-2 first-letter:pt-1 first-letter:text-matcha">
              Lơ Tơ Mơ bắt đầu từ một câu hỏi giản dị: vì sao matcha ngon lại
              thường bị vây trong nghi thức? Chúng tôi muốn giữ lại vị trà thật,
              nhưng bỏ đi sự rườm rà — để ai cũng có thể cầm một ly matcha Uji
              trên tay giữa phố.
            </p>
            <p className="text-[15px] leading-relaxed text-ink/75 text-justify hyphens-auto mt-4">
              Không phòng trà, không nghi lễ. Chỉ còn nhịp sống thường ngày và
              một ly nước mát mang theo bên mình.
            </p>
          </StaggerItem>

          {/* column 2 — continuation + pull quote */}
          <StaggerItem
            variants={fadeUp}
            className="md:px-7 md:border-l md:border-ink/15"
          >
            <p className="text-[15px] leading-relaxed text-ink/75 text-justify hyphens-auto">
              Matcha được nhập trực tiếp từ Uji, Kyoto; trân châu đường đen nấu
              mới mỗi ngày; sữa tươi nguyên kem, không bột kem. Mỗi ly là kết quả
              của sự tỉ mỉ, nhưng phục vụ theo nhịp nhanh của đời sống.
            </p>
            <blockquote className="mt-5 border-l-2 border-orange-accent pl-4 font-baloo font-bold text-xl md:text-2xl text-ink leading-snug">
              “Giữ vị trà thật,
              <br />
              bỏ đi sự rườm rà.”
            </blockquote>
          </StaggerItem>

          {/* column 3 — lead photo */}
          <StaggerItem
            variants={fadeUp}
            className="md:pl-7 md:border-l md:border-ink/15"
          >
            <figure className="relative">
              <div className="relative aspect-[4/5] bg-matcha border-2 border-ink flex items-center justify-center overflow-hidden">
                <div className="absolute inset-2 border border-dashed border-paper/40" />
                <div
                  className="absolute inset-0 opacity-25 mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--ink) 1px, transparent 1px)",
                    backgroundSize: "5px 5px",
                  }}
                />
                <div className="relative text-center px-4">
                  <DoodleLeaf className="text-paper/70 mx-auto mb-2" size={48} />
                  <p className="font-mono text-paper/50 text-[10px] uppercase tracking-wide">
                    Ảnh không gian quán
                  </p>
                </div>
              </div>

              {/* handcraft stamp */}
              <motion.div
                className="absolute -top-4 -right-4 bg-orange-accent text-ink border-2 border-ink sticker-shadow-sm w-20 h-20 flex items-center justify-center rounded-full rotate-6 z-10"
                initial={{ scale: 0, rotate: -30 }}
                whileInView={{ scale: 1, rotate: 6 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.4,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <div className="text-center font-mono leading-tight">
                  <span className="block text-lg font-bold">100%</span>
                  <span className="text-[9px] uppercase">Thủ công</span>
                </div>
              </motion.div>

              <figcaption className="font-mono text-[10px] leading-snug text-ink/50 mt-2 border-t border-ink/10 pt-1.5">
                Không gian Lơ Tơ Mơ tại Thủ Đức — nơi phố chậm lại một nhịp.
                <span className="block text-ink/35 mt-0.5">Ảnh: L.T.M</span>
              </figcaption>
            </figure>
          </StaggerItem>
        </StaggerParent>

        {/* ── DATA STRIP ───────────────────────────────────── */}
        <Reveal className="mt-10">
          <div className="grid grid-cols-3 border-2 border-ink divide-x-2 divide-ink">
            {stats.map((s) => (
              <div key={s.n} className="px-4 py-5 text-center">
                <span className="block font-baloo font-extrabold text-2xl md:text-4xl text-orange-accent leading-none">
                  {s.n}
                </span>
                <span className="block font-mono text-[10px] md:text-[11px] uppercase tracking-wide text-ink/50 mt-2">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
