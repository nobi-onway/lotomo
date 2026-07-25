/* Một "trang" của ấn phẩm khi đọc trên mobile.
   Mobile: chiếm trọn màn hình, cuộn dọc riêng, snap ngang trong Reader.
   Desktop (md+): `contents` — hộp này biến mất, các section xếp dọc như cũ.

   `tone` tô nền cho phần chừa dưới thanh tab — nếu để trống sẽ lộ nền body
   thành một dải sáng khi cuộn tới đáy trang. */

export default function Panel({
  id,
  tone = "paper",
  children,
}: {
  id: string;
  tone?: "paper" | "ink";
  children: React.ReactNode;
}) {
  return (
    <div
      data-panel={id}
      className={`relative h-[100dvh] w-full shrink-0 snap-start snap-always overflow-y-auto overscroll-y-contain pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:contents ${
        tone === "ink" ? "bg-ink" : "bg-paper"
      }`}
    >
      {children}
    </div>
  );
}
