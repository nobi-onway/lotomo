"use client";

import { Reveal, fadeLeft, fadeRight, StaggerParent, StaggerItem, motion } from "./Motion";
import { DoodleLeaf, ZigzagLine } from "./icons/Doodle";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <p className="font-mono uppercase tracking-widest text-orange-accent text-sm mb-3">
            Về Chúng Tôi
          </p>
          <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-ink">
            Câu Chuyện Lơ Tơ Mơ
          </h2>
          <div className="w-12 h-1 bg-matcha mx-auto mt-6" />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image - slide from left */}
          <Reveal variants={fadeLeft} className="relative">
            <div className="aspect-[4/5] bg-matcha border-2 border-ink sticker-shadow relative flex items-center justify-center -rotate-1">
              <div className="absolute inset-3 border border-dashed border-paper/40" />
              <div className="text-center px-8">
                <DoodleLeaf className="text-paper/70 mx-auto mb-4" size={56} />
                <p className="font-mono text-paper/50 text-xs uppercase tracking-wide">
                  Ảnh không gian quán
                  <br />
                  sẽ đặt ở đây
                </p>
              </div>
            </div>
            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-orange-accent text-ink border-2 border-ink sticker-shadow-sm w-28 h-28 flex items-center justify-center rotate-6"
              initial={{ scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: 6 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6, type: "spring", stiffness: 200 }}
            >
              <div className="text-center font-mono">
                <span className="block text-2xl">100%</span>
                <span className="text-xs uppercase">Thủ Công</span>
              </div>
            </motion.div>
          </Reveal>

          {/* Content - slide from right */}
          <Reveal variants={fadeRight}>
            <div className="space-y-6">
              <div>
                <h3 className="font-baloo font-bold text-2xl md:text-3xl text-ink leading-snug">
                  Từ tinh hoa Nhật Bản đến từng giác quan của bạn
                </h3>
                <ZigzagLine className="text-matcha w-24 mt-2" />
              </div>
              <p className="text-ink/70 text-lg leading-relaxed">
                Lơ Tơ Mơ ra đời từ niềm đam mê với nghệ thuật pha chế matcha
                truyền thống Nhật Bản. Chúng tôi tin rằng mỗi tách trà không
                chỉ là một thức uống, mà là một trải nghiệm — từ cách nguyên
                liệu được chọn lọc, đến quy trình pha chế tỉ mỉ.
              </p>
              <p className="text-ink/70 text-lg leading-relaxed">
                Với nguồn matcha nhập khẩu trực tiếp từ Uji, Kyoto, chúng tôi
                mang đến hương vị chân thực và tinh tế nhất. Mỗi sản phẩm tại
                Lơ Tơ Mơ đều được pha chế thủ công, đảm bảo chất lượng và sự
                độc đáo trong từng chi tiết.
              </p>

              {/* Stats with stagger */}
              <StaggerParent className="grid grid-cols-3 gap-6 pt-6 border-t-2 border-ink">
                <StaggerItem>
                  <span className="block font-mono text-3xl text-orange-accent">
                    100%
                  </span>
                  <span className="text-sm text-ink/50">
                    Matcha Nhật Bản
                  </span>
                </StaggerItem>
                <StaggerItem>
                  <span className="block font-mono text-3xl text-orange-accent">
                    20+
                  </span>
                  <span className="text-sm text-ink/50">
                    Công thức độc quyền
                  </span>
                </StaggerItem>
                <StaggerItem>
                  <span className="block font-mono text-3xl text-orange-accent">
                    Thủ công
                  </span>
                  <span className="text-sm text-ink/50">
                    Từng tách trà
                  </span>
                </StaggerItem>
              </StaggerParent>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
