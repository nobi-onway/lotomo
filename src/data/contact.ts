import { openingHours } from "./hours";

export const address = "30 đường số 16, Thủ Đức, TP.HCM";
export const phone = "0867 517 546";

export type ContactRow = {
  label: string;
  value: string;
  href?: string;
  live?: boolean;
};

export const contactInfo: ContactRow[] = [
  { label: "Địa chỉ", value: address },
  { label: "Giờ mở cửa", value: `${openingHours.label} mỗi ngày`, live: true },
  {
    label: "Điện thoại",
    value: phone,
    href: `tel:${phone.replaceAll(" ", "")}`,
  },
];
