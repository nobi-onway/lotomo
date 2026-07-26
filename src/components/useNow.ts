"use client";

import { useEffect, useState } from "react";

/* Đồng hồ thực — trả về null cho tới khi mount xong.
   Tuyệt đối không lấy `new Date()` ở lần render đầu: HTML tĩnh được sinh lúc
   build nên giờ bị đóng băng ở thời điểm build, và `suppressHydrationWarning`
   khiến React giữ nguyên nội dung server (không vá lại) — nếu giá trị phía
   client không đổi giữa các lần render thì DOM sẽ mãi hiển thị giá trị cũ. */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}
