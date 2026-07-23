/* Thông tin liên hệ — giờ mở lấy chung từ openingHours để không lệch */
import { openingHours } from "./hero";

export type ContactRow = { label: string; value: string; live?: boolean };

export const contactInfo: ContactRow[] = [
  { label: "Địa chỉ", value: "30 đường số 16, Thủ Đức" },
  { label: "Giờ mở", value: openingHours.label, live: true },
  { label: "Điện thoại", value: "0123 456 789" },
  { label: "Email", value: "hello@lotomo.vn" },
];
