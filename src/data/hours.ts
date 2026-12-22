/* Giờ hoạt động — tính bằng số phút kể từ 00:00, giờ Việt Nam */
export const openingHours = {
  open: 10 * 60, // 10:00
  close: 21 * 60, // 21:00
  label: "10:00 – 21:00",
};

/* Đang mở cửa? — luôn tính theo giờ Việt Nam (UTC+7), không theo máy khách */
export const isOpen = (d: Date): boolean => {
  const m = (d.getUTCHours() * 60 + d.getUTCMinutes() + 7 * 60) % (24 * 60);
  return m >= openingHours.open && m < openingHours.close;
};
