/* Logo quán — dùng logo.png làm mask nên màu ăn theo `text-*` của phần tử cha.
   Chỉ cần đặt chiều rộng (w-*), chiều cao tự theo tỉ lệ. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Lơ Tơ Mơ"
      className={`block bg-current ${className}`}
      style={{
        aspectRatio: "957 / 243",
        maskImage: "url(/logo.png)",
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskImage: "url(/logo.png)",
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
