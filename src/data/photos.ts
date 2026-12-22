import fs from "node:fs";
import path from "node:path";

export type ShopPhoto = { src: string; zoom: boolean };

/* Ảnh có viền đen trên dưới: phóng vào phần giữa cho đầy khung */
const LETTERBOXED = ["f6259264-2675-4e57-a087-9461c67a43a7.jpg"];

/* Ảnh quán: thả file vào public/moments là cuộn phim tự hiện, xếp theo tên file.
   (Chỉ gọi từ server component.) */
export function getShopPhotos(): ShopPhoto[] {
  const dir = path.join(process.cwd(), "public", "moments");
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "vi", { numeric: true }))
    .map((f) => ({
      src: `/moments/${encodeURIComponent(f)}`,
      zoom: LETTERBOXED.includes(f),
    }));
}
