import * as React from "react"

const TABBABLE = [
  "a[href]",
  "button:not(:disabled)",
  "input:not(:disabled, [type=hidden])",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "summary",
  "iframe",
  ":is(audio, video)[controls]",
  "[contenteditable]:not([contenteditable=false])",
  '[tabindex]:not([tabindex^="-"])',
].join(", ")

/**
 * tabIndex cho một vùng cuộn: 0 khi đang cuộn được mà bên trong chỉ có chữ, hình (điều khoản, bài viết), để cuộn được bằng phím
 * mũi tên, Space, Page Down. Chrome và Firefox tự làm việc này, Safari thì không. Có link, nút, ô nhập bên trong thì undefined:
 * Tab tới chúng là vùng tự cuộn theo.
 */
export function useScrollFocus(ref: React.RefObject<HTMLElement | null>) {
  const [stop, setStop] = React.useState(false)
  // Không có mảng phụ thuộc: nội dung đổi là vẽ lại, đọc lại luôn. ResizeObserver lo phần tự đổi cỡ (ảnh tải xong, xoay màn hình).
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => {
      // Chừa 1 px cho cỡ lẻ bị làm tròn.
      const scrolls =
        el.scrollHeight > el.clientHeight + 1 ||
        el.scrollWidth > el.clientWidth + 1
      setStop(scrolls && !el.querySelector(TABBABLE))
    }
    read()
    const size = new ResizeObserver(read)
    size.observe(el)
    for (const child of el.children) size.observe(child)
    return () => size.disconnect()
  })
  return stop ? 0 : undefined
}
