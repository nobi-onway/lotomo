/* Thực đơn — lấy theo https://lotomo.posapp.vn/ (12/2026).
   Đổi giá/món trên POS thì cập nhật lại ở đây. */

export interface MenuItem {
  name: string;
  /** Giá (đồng) theo size; món một giá thì chỉ có một phần tử và bỏ `size` */
  prices: { size?: string; price: number }[];
  /** Ảnh trong /public/menu */
  image: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

const ml = (m: number, l: number) => [
  { size: "M", price: m },
  { size: "L", price: l },
];
const only = (price: number, size?: string) => [{ size, price }];

export const menuCategories: MenuCategory[] = [
  {
    id: "matcha",
    title: "Matcha",
    items: [
      {
        name: "Matcha Latte",
        prices: ml(27000, 32000),
        image: "/menu/matcha-latte.webp",
      },
      {
        name: "Matcha Oatmilk",
        prices: ml(30000, 35000),
        image: "/menu/matcha-oatmilk.webp",
      },
      {
        name: "Matcha Caramel",
        prices: ml(30000, 35000),
        image: "/menu/matcha-caramel.webp",
      },
      {
        name: "Matcha Xoài",
        prices: ml(30000, 35000),
        image: "/menu/matcha-xoai.webp",
      },
      {
        name: "Matcha Dâu",
        prices: ml(30000, 35000),
        image: "/menu/matcha-dau.webp",
      },
      {
        name: "Creamy Matcha",
        prices: ml(30000, 35000),
        image: "/menu/creamy-matcha.webp",
      },
    ],
  },
  {
    id: "matcha-fusion",
    title: "Matcha Fusion",
    items: [
      {
        name: "Matcha Cốm Dừa",
        prices: ml(32000, 37000),
        image: "/menu/matcha-com-dua.webp",
      },
      {
        name: "Brownie Matcha",
        prices: ml(36000, 42000),
        image: "/menu/brownie-matcha.webp",
      },
      {
        name: "Tiramisu Matcha",
        prices: only(36000, "M"),
        image: "/menu/tiramisu-matcha.webp",
      },
      {
        name: "Coco Matcha",
        prices: [
          { size: "S", price: 35000 },
          { size: "L", price: 40000 },
        ],
        image: "/menu/coco-matcha.webp",
      },
      {
        name: "Oreo Matcha",
        prices: only(35000, "M"),
        image: "/menu/oreo-matcha.webp",
      },
    ],
  },
  {
    id: "houjicha",
    title: "Houjicha",
    items: [
      {
        name: "Houjicha Latte",
        prices: ml(27000, 32000),
        image: "/menu/houjicha-latte.webp",
      },
      {
        name: "Houjicha Oatmilk",
        prices: ml(30000, 35000),
        image: "/menu/houjicha-oatmilk.webp",
      },
      {
        name: "Houjicha Creamy",
        prices: ml(30000, 35000),
        image: "/menu/houjicha-creamy.webp",
      },
    ],
  },
  {
    id: "tra-sua",
    title: "Trà sữa",
    items: [
      {
        name: "Ô Lông Sữa Đặc Sản",
        prices: only(25000, "L"),
        image: "/menu/o-long-sua-dac-san.webp",
      },
      {
        name: "Ô Lông Nhài Sữa",
        prices: only(25000, "L"),
        image: "/menu/o-long-nhai-sua.webp",
      },
      {
        name: "Trà Xanh Nhài Sữa",
        prices: only(25000, "L"),
        image: "/menu/tra-xanh-nhai-sua.webp",
      },
      {
        name: "Trà Sữa Xoài",
        prices: only(27000),
        image: "/menu/tra-sua-xoai.webp",
      },
      {
        name: "Ô Lông Sữa Cacao",
        prices: only(27000, "L"),
        image: "/menu/o-long-sua-cacao.webp",
      },
    ],
  },
  {
    id: "tra-trai-cay",
    title: "Trà trái cây",
    items: [
      {
        name: "Lục Trà Dưa Lưới",
        prices: only(25000, "L"),
        image: "/menu/luc-tra-dua-luoi.webp",
      },
      {
        name: "Lục Trà Xoài",
        prices: only(25000, "L"),
        image: "/menu/luc-tra-xoai.webp",
      },
      {
        name: "Ô Lông Macchiato",
        prices: only(25000, "L"),
        image: "/menu/o-long-macchiato.webp",
      },
      {
        name: "Lục Trà Xoài Macchiato",
        prices: only(25000, "L"),
        image: "/menu/luc-tra-xoai-macchiato.webp",
      },
    ],
  },
  {
    id: "ca-phe",
    title: "Cà phê",
    items: [
      {
        name: "Đen Đá",
        prices: only(20000, "M"),
        image: "/menu/den-da.webp",
      },
      {
        name: "Cà Phê Sữa",
        prices: only(22000, "M"),
        image: "/menu/ca-phe-sua.webp",
      },
      {
        name: "Bạc Xỉu",
        prices: only(25000, "M"),
        image: "/menu/bac-xiu.webp",
      },
      {
        name: "Cà Phê Muối",
        prices: only(25000, "S"),
        image: "/menu/ca-phe-muoi.webp",
      },
    ],
  },
  {
    id: "topping",
    title: "Topping",
    items: [
      {
        name: "Trân Châu Hoàng Kim Mini",
        prices: only(5000),
        image: "/menu/tran-chau-hoang-kim-mini.webp",
      },
      {
        name: "Trân Châu Trắng",
        prices: only(5000),
        image: "/menu/tran-chau-trang.webp",
      },
      {
        name: "Thạch Lá Dứa",
        prices: only(5000),
        image: "/menu/thach-la-dua.webp",
      },
      {
        name: "Milkfoam",
        prices: only(7000),
        image: "/menu/milkfoam.webp",
      },
    ],
  },
];
