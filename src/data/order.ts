/* Smart link cửa hàng trên GrabFood — nguồn duy nhất cho mọi nút đặt món:
   nút "Đặt ngay" ở trang Sản phẩm, icon Grab ở Liên hệ và ở Footer. */

export const GRAB_URL =
  "https://applink.grab.com/open?screenType=GRABFOOD&merchantIDs=5-C74ZCVDGJ6D2GJ&sourceID=SMART_LINK&smartLinkID=c76ad273-487e-4482-88b2-11f00e7c9359";

export const orderLink = {
  href: GRAB_URL,
  label: "Đặt ngay",
};
