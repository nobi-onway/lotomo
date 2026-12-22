/* Các trang — dùng chung cho nav desktop và thanh tab dưới (mobile) */

export type SectionNav = {
  id: string;
  href: string;
  label: string;
  /* Dòng chữ nhỏ in phía trên nhãn tab */
  rubric: string;
};

export const sections: SectionNav[] = [
  { id: "home", href: "#home", label: "Trang chủ", rubric: "Lơ Tơ Mơ" },
  {
    id: "featured-drink",
    href: "#featured-drink",
    label: "Sản phẩm",
    rubric: "Matcha",
  },
  { id: "menu", href: "#menu", label: "Thực đơn", rubric: "Giá món" },
  { id: "gallery", href: "#gallery", label: "Hình ảnh", rubric: "Ở quán" },
  { id: "contact", href: "#contact", label: "Liên hệ", rubric: "Thủ Đức" },
];
