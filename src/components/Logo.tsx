/* Logo quán — dùng logo.png làm mask, mặc định là màu xanh gốc của logo.
   Chỉ cần đặt chiều rộng (w-*), chiều cao tự theo tỉ lệ. */
export default function Logo({
  className = "",
  color = "#1d5632",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span
      role="img"
      aria-label="Lơ Tơ Mơ"
      className={`block ${className}`}
      style={{
        backgroundColor: color,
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
