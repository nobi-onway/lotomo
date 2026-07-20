export interface MenuItem {
  name: string;
  description?: string;
  /** Price for size M, used together with priceL when a drink has two sizes */
  priceM?: string;
  /** Price for size L, used together with priceM when a drink has two sizes */
  priceL?: string;
  /** Single price, used when a drink only has one size */
  price?: string;
  /** Optional highlight sticker, e.g. "Bán chạy", "Mới", "Đặc biệt" */
  tag?: string;
  /** Marks a house-signature drink (footnote ✳) */
  signature?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  /** Small note shown next to the title, e.g. "Size L" */
  note?: string;
  /** Short editorial line under the category title */
  subtitle?: string;
  items: MenuItem[];
}

export interface MenuOption {
  name: string;
  description?: string;
  /** Extra charge, e.g. "+5.000" */
  extra?: string;
}

export interface MenuOptionGroup {
  id: string;
  title: string;
  options: MenuOption[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "best-seller",
    title: "Best Seller",
    subtitle: "Ba cái tên được gọi nhiều nhất mỗi ngày",
    items: [
      {
        name: "Matcha Latte",
        description: "Sữa tươi, matcha",
        priceM: "25.000",
        priceL: "30.000",
        tag: "Bán chạy",
        signature: true,
      },
      {
        name: "Matcha Xoài",
        description: "Sữa tươi, matcha, mứt xoài",
        priceM: "30.000",
        priceL: "35.000",
        tag: "Mới",
      },
      {
        name: "Matcha Caramel",
        description: "Sữa tươi, matcha, sốt caramel",
        priceM: "30.000",
        priceL: "35.000",
      },
    ],
  },
  {
    id: "must-try",
    title: "Must Try",
    subtitle: "Barista gợi ý bạn thử một lần",
    items: [
      {
        name: "Creamy Matcha",
        description: "Sữa tươi, matcha, lớp kem béo ngậy",
        priceM: "30.000",
        priceL: "35.000",
      },
      {
        name: "Matcha Cold Whisk",
        description: "Matcha whisk với sữa lạnh",
        priceM: "30.000",
        priceL: "35.000",
      },
      {
        name: "Matcha Dâu",
        description: "Sữa tươi, matcha, mứt dâu",
        priceM: "30.000",
        priceL: "35.000",
      },
    ],
  },
  {
    id: "matcha-fusion",
    title: "Matcha Fusion",
    subtitle: "Matcha hoà cùng lớp topping đặc trưng",
    items: [
      {
        name: "Matcha Tiramisu",
        description: "Sữa tươi, matcha, tiramisu",
        priceM: "35.000",
        priceL: "40.000",
        tag: "Đặc biệt",
        signature: true,
      },
      {
        name: "Matcha Creamy Oreo",
        description: "Sữa tươi, matcha, bánh oreo và lớp kem béo mịn",
        priceM: "35.000",
        priceL: "40.000",
      },
      {
        name: "Matcha Pudding Chuối",
        description: "Sữa tươi, matcha, bánh pudding chuối",
        priceM: "35.000",
        priceL: "40.000",
      },
    ],
  },
  {
    id: "tra-sua-nguyen-la",
    title: "Trà Sữa Nguyên Lá",
    note: "Size L",
    items: [
      {
        name: "Lục Trà Sữa Hoàng Kim",
        price: "25.000",
        tag: "Bán chạy",
        signature: true,
      },
      { name: "Trà Sữa Hoàng Kim", price: "25.000" },
      { name: "Hồng Trà Sữa / Lục Trà Sữa", price: "20.000" },
      { name: "Trà Sữa Cacao", price: "25.000" },
      { name: "Lục Trà Sữa Xoài Hoàng Kim", price: "25.000" },
      { name: "Trà Sữa Matcha", price: "25.000" },
      { name: "Hồng Trà Sữa Macchiato", price: "25.000" },
    ],
  },
  {
    id: "cacao",
    title: "Cacao",
    subtitle: "Cacao nguyên chất, vị đậm ít ngọt",
    items: [
      { name: "Cacao Latte", priceM: "25.000", priceL: "30.000" },
      { name: "Cacao Kem Muối", priceM: "30.000", priceL: "35.000" },
      {
        name: "Cacao Tiramisu",
        priceM: "35.000",
        priceL: "40.000",
        tag: "Đặc biệt",
      },
      { name: "Cacao Oatside", priceM: "30.000", priceL: "35.000" },
    ],
  },
  {
    id: "tra-nguyen-ban",
    title: "Trà Nguyên Bản",
    note: "Size L",
    items: [
      { name: "Hồng Trà Sủi Bọt", price: "12.000" },
      { name: "Hồng Trà Thạch Dừa", price: "15.000" },
      { name: "Hồng Trà Macchiato", price: "22.000" },
      { name: "Lục Trà Macchiato", price: "22.000" },
    ],
  },
  {
    id: "tra-trai-cay",
    title: "Trà Trái Cây",
    note: "Size L",
    items: [
      { name: "Lục Trà Dưa Lưới", price: "22.000" },
      { name: "Lục Trà Việt Quất", price: "22.000" },
      { name: "Lục Trà Xoài", price: "22.000" },
      { name: "Lục Trà Xoài Macchiato", price: "25.000" },
      { name: "Hồng Trà Dâu Macchiato", price: "25.000" },
    ],
  },
];

export const toppings: MenuItem[] = [
  { name: "Trân Châu Hoàng Kim Mini", price: "5.000" },
  { name: "Hạt Củ Năng", price: "5.000" },
  { name: "Thạch Dừa Nguyên Vị", price: "5.000" },
  { name: "Ô Long 3Q", price: "5.000" },
  { name: "Trân Châu Trắng", price: "5.000" },
];

export const menuOptionGroups: MenuOptionGroup[] = [
  {
    id: "loai-sua",
    title: "Chọn Loại Sữa",
    options: [
      { name: "Sữa Tươi", description: "Mặc định" },
      { name: "Sữa Oatside", extra: "+5.000" },
    ],
  },
  {
    id: "bot-matcha",
    title: "Chọn Bột Matcha",
    options: [
      {
        name: "Matcha Lơ Mơ",
        description: "Thơm trà, không tanh, hậu thanh",
      },
      {
        name: "Uji Kawa",
        description: "Chát nhẹ, không tanh, hậu thanh",
        extra: "+5.000",
      },
      {
        name: "Fuji Mk4",
        description: "Đậm trà, nutty, béo ngậy, thơm đậu rang",
        extra: "+10.000",
      },
    ],
  },
];
