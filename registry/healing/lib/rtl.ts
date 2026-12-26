import type * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"

/** Phần tử có nằm trong chỗ viết từ phải sang trái không. Đọc ngay trên trang (dir gần nhất) nên không cần DirectionProvider. */
export const isRtl = (el: Element) => getComputedStyle(el).direction === "rtl"

const OTHER_WAY: Record<string, string> = {
  ArrowLeft: "ArrowRight",
  ArrowRight: "ArrowLeft",
}

/** Phím vừa bấm, đọc theo chiều chữ: "ArrowRight" là đi tiếp theo dòng, nên ở chỗ viết từ phải sang trái đó là phím ←. */
export const flowKey = (event: React.KeyboardEvent) =>
  (isRtl(event.currentTarget) && OTHER_WAY[event.key]) || event.key

/**
 * dir của khung nổi. Khung nổi gắn vào cuối trang, không nằm trong phần tử dir="rtl" đang mở nó, nên lấy hướng chữ từ
 * DirectionProvider. Hướng mặc định thì không đặt gì: khung nổi theo trang.
 */
export const usePortalDir = () => (useDirection() === "rtl" ? "rtl" : undefined)
