"use client";

import { Reveal, fadeLeft, fadeRight, StaggerParent, StaggerItem, motion } from "./Motion";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-warm-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <p className="text-green-primary text-lg tracking-wide mb-3">
            Về Chúng Tôi
          </p>
          <h2 className="text-4xl md:text-5xl text-green-deeper">
            Câu Chuyện Lơ Tơ Mơ
          </h2>
          <div className="w-12 h-px bg-green-primary mx-auto mt-6" />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image - slide from left */}
          <Reveal variants={fadeLeft} className="relative">
            <div className="aspect-[4/5] bg-cream rounded-2xl overflow-hidden relative">
              <div className="absolute inset-4 bg-white rounded-lg shadow-lg p-3">
                <div className="w-full h-full bg-gradient-to-br from-green-primary/20 via-green-light/30 to-green-accent/20 rounded flex items-center justify-center">
                  <div className="text-center p-8">
                    <svg
                      width="64"
                      height="64"
                      viewBox="0 0 48 48"
                      fill="none"
                      className="text-green-primary/40 mx-auto mb-4"
                    >
                      <path
                        d="M24 4C24 4 8 16 8 28C8 36.837 15.163 44 24 44C32.837 44 40 36.837 40 28C40 16 24 4 24 4Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="text-green-deeper/40 text-base italic">
                      Hình ảnh pha chế matcha
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge with pulse */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-green-primary text-white rounded-full w-28 h-28 flex items-center justify-center shadow-xl"
              initial={{ scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6, type: "spring", stiffness: 200 }}
            >
              <div className="text-center">
                <span className="block text-2xl">100%</span>
                <span className="text-sm">Thủ Công</span>
              </div>
            </motion.div>
          </Reveal>

          {/* Content - slide from right */}
          <Reveal variants={fadeRight}>
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl text-green-deeper leading-snug">
                Từ tinh hoa Nhật Bản đến từng giác quan của bạn
              </h3>
              <p className="text-foreground/70 text-lg leading-relaxed">
                Lơ Tơ Mơ ra đời từ niềm đam mê với nghệ thuật pha chế matcha
                truyền thống Nhật Bản. Chúng tôi tin rằng mỗi tách trà không
                chỉ là một thức uống, mà là một trải nghiệm — từ cách nguyên
                liệu được chọn lọc, đến quy trình pha chế tỉ mỉ.
              </p>
              <p className="text-foreground/70 text-lg leading-relaxed">
                Với nguồn matcha nhập khẩu trực tiếp từ Uji, Kyoto, chúng tôi
                mang đến hương vị chân thực và tinh tế nhất. Mỗi sản phẩm tại
                Lơ Tơ Mơ đều được pha chế thủ công, đảm bảo chất lượng và sự
                độc đáo trong từng chi tiết.
              </p>

              {/* Stats with stagger */}
              <StaggerParent className="grid grid-cols-3 gap-6 pt-6 border-t border-cream-dark">
                <StaggerItem>
                  <span className="block text-3xl text-green-primary">
                    100%
                  </span>
                  <span className="text-sm text-foreground/50">
                    Matcha Nhật Bản
                  </span>
                </StaggerItem>
                <StaggerItem>
                  <span className="block text-3xl text-green-primary">20+</span>
                  <span className="text-sm text-foreground/50">
                    Công thức độc quyền
                  </span>
                </StaggerItem>
                <StaggerItem>
                  <span className="block text-3xl text-green-primary">
                    Thủ công
                  </span>
                  <span className="text-sm text-foreground/50">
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
