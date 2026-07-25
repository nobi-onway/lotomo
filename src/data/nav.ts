/* Mục lục ấn phẩm — dùng chung cho nav desktop và thanh tab dưới (mobile) */

export type SectionNav = {
  id: string;
  href: string;
  label: string;
  /* Rubric — loại nội dung của trang, in phía trên nhãn tab */
  rubric: string;
};

export const sections: SectionNav[] = [
  { id: "home", href: "#home", label: "Trang chủ", rubric: "Tạp chí" },
  {
    id: "featured-drink",
    href: "#featured-drink",
    label: "Sản phẩm",
    rubric: "Quảng cáo",
  },
  { id: "menu", href: "#menu", label: "Thực đơn", rubric: "Tờ rời" },
  { id: "gallery", href: "#gallery", label: "Không gian", rubric: "Phóng sự" },
  { id: "contact", href: "#contact", label: "Liên hệ", rubric: "Rao vặt" },
];
