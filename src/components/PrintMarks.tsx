/* print-style crosshair registration mark — shared by the Hero cover and the Menu page */
export function CropMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute w-3 h-3 ${className}`}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/40" />
      <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-ink/40" />
    </span>
  );
}

/* four corner crop marks positioned on the edges of a bordered frame */
export function CornerCropMarks() {
  return (
    <>
      <CropMark className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      <CropMark className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
      <CropMark className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
      <CropMark className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />
    </>
  );
}
