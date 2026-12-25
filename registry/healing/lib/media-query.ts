import * as React from "react"

/**
 * Đọc ngay lúc gọi, dùng khi xử lý sự kiện: bấm lúc trang vừa tải xong thì hook bên dưới có thể còn giữ giá trị của máy chủ.
 * `matchMedia` không có trong jsdom: test của nơi dùng vẫn chạy, coi như không khớp.
 */
export const matchesMedia = (query: string) =>
  window.matchMedia?.(query).matches ?? false

/**
 * true khi màn hình khớp `query`. Máy chủ không biết màn hình nên HTML đầu tiên theo `initial`: phần thấy ngay khi mở trang
 * thì chọn bằng CSS, hook này cho phần chỉ có sau khi bấm (khung nổi, ngăn kéo, số tháng của lịch).
 */
export function useMediaQuery(query: string, initial = false) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia?.(query)
      list?.addEventListener("change", onChange)
      return () => list?.removeEventListener("change", onChange)
    },
    [query]
  )
  return React.useSyncExternalStore(
    subscribe,
    () => matchesMedia(query),
    () => initial
  )
}

const REDUCED = "(prefers-reduced-motion: reduce)"

/** Người dùng tắt chuyển động trong cài đặt máy. Gọi trong lúc xử lý sự kiện; cần vẽ lại khi đổi thì dùng `useReducedMotion`. */
export const reducedMotion = () => matchesMedia(REDUCED)

export const useReducedMotion = () => useMediaQuery(REDUCED)

/** `behavior` cho `scrollTo`, `scrollBy`, `scrollIntoView`: cuộn êm, hoặc nhảy thẳng tới nơi khi người dùng tắt chuyển động. */
export const smoothScroll = (): ScrollBehavior =>
  reducedMotion() ? "instant" : "smooth"
