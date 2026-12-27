"use client"

import * as React from "react"
import {
  useDirection,
  type TextDirection,
} from "@base-ui/react/direction-provider"

/** Phần tử có nằm trong chỗ viết từ phải sang trái không. Đọc ngay trên trang (dir gần nhất) nên không cần DirectionProvider. */
export const isRtl = (el: Element) => getComputedStyle(el).direction === "rtl"

const OTHER_WAY: Record<string, string> = {
  ArrowLeft: "ArrowRight",
  ArrowRight: "ArrowLeft",
}

/** Phím vừa bấm, đọc theo chiều chữ: "ArrowRight" là đi tiếp theo dòng, nên ở chỗ viết từ phải sang trái đó là phím ←. */
export const flowKey = (event: React.KeyboardEvent) =>
  (isRtl(event.currentTarget) ? OTHER_WAY[event.key] : undefined) ?? event.key

/** Có DirectionProvider nào nói rõ chiều chữ không: useDirection của Base UI trả về "ltr" cả khi không có provider. */
export const DirectionIsSet = React.createContext(false)

/**
 * dir của khung nổi. Khung nổi gắn vào cuối trang, không nằm trong phần tử đang mở nó, nên lấy chiều chữ từ DirectionProvider gần
 * nhất: menu mở trong một khung viết từ trái sang phải cũng viết từ trái sang phải, dù cả trang viết từ phải sang trái. Không có
 * provider thì không đặt gì: khung nổi theo trang.
 */
export function usePortalDir(): TextDirection | undefined {
  const isSet = React.useContext(DirectionIsSet)
  const direction = useDirection()
  return isSet || direction === "rtl" ? direction : undefined
}
