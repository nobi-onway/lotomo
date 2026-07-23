/* Nội dung & cấu hình cho phần Hero (trang nhất) */

export type Fact = { k: string; v: string };

/* Châm ngôn chạy trên dải ribbon (evergreen, không cần dữ kiện thật) */
export const quotes: string[] = [
  "Trà ngon không vội.",
  "Phố đông, mình cứ chậm.",
  "Một ngụm Uji, một nhịp thở.",
];

/* Giờ hoạt động — tính bằng số phút kể từ 00:00 */
export const openingHours = {
  open: 16 * 60 + 30, // 16:30
  close: 22 * 60, // 22:00
  label: "16:30 – 22:00",
};

/* Đang mở cửa? — dựa trên giờ thực */
export const isOpen = (d: Date): boolean => {
  const m = d.getHours() * 60 + d.getMinutes();
  return m >= openingHours.open && m < openingHours.close;
};

/* Hộp thông tin (fact box) */
export const facts: Fact[] = [
  { k: "Địa chỉ", v: "30 đường số 16, Thủ Đức" },
  { k: "Giờ mở", v: openingHours.label },
  { k: "Giá", v: "Từ 25.000đ" },
];

/* Thứ trong tuần (getDay: 0 = Chủ Nhật) */
export const WEEKDAYS = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];
