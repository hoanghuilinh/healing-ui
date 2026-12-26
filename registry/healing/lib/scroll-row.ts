import * as React from "react"

import { smoothScroll } from "@/registry/healing/lib/media-query"

// Hàng ngang dài hơn khung (tab, chú thích biểu đồ) có nút tới lui: đang ở đầu hay cuối hàng, bấm một lần thì đi bao xa.
// Đầu và cuối theo chiều chữ: viết từ phải sang trái thì đầu hàng ở bên phải và scrollLeft đi về số âm.

type RowEdges = {
  /** null: chưa đo (HTML từ máy chủ). Khi đó vẫn để hàng cuộn được, trang không tràn trước khi JavaScript chạy. */
  overflow: boolean | null
  start: boolean
  end: boolean
}

/** Hàng có dài hơn khung không, đang chạm đầu hay cuối. content: nội dung của hàng, đổi thì đo lại. */
export function useRowEdges(
  ref: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  content: unknown
): RowEdges {
  const [edges, setEdges] = React.useState<RowEdges>({
    overflow: null,
    start: true,
    end: true,
  })
  React.useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      const passed = Math.abs(el.scrollLeft)
      const next = {
        overflow: max > 1,
        start: passed <= 1,
        end: passed >= max - 1,
      }
      setEdges((now) =>
        now.overflow === next.overflow &&
        now.start === next.start &&
        now.end === next.end
          ? now
          : next
      )
    }
    // Theo dõi cả từng mục: chữ, số đếm đổi thì bề rộng hàng đổi mà khung không đổi.
    const size = new ResizeObserver(update)
    size.observe(el)
    for (const item of el.children) size.observe(item)
    el.addEventListener("scroll", update, { passive: true })
    return () => {
      size.disconnect()
      el.removeEventListener("scroll", update)
    }
  }, [ref, enabled, content])
  return edges
}

/** Cuộn hàng về đầu (-1) hoặc về cuối (1), mỗi lần 80% khung. Phần còn lại ngắn hơn khung thì cuộn hết, khỏi bấm thêm một lần. */
export function scrollRow(el: HTMLElement, direction: -1 | 1) {
  const room = el.clientWidth
  const passed = Math.abs(el.scrollLeft)
  const rest = direction < 0 ? passed : el.scrollWidth - room - passed
  const forward = getComputedStyle(el).direction === "rtl" ? -1 : 1
  el.scrollBy({
    left: direction * forward * (rest < room ? rest : room * 0.8),
    behavior: smoothScroll(),
  })
}

/** Cuộn hàng (không cuộn trang) vừa đủ để thấy trọn một mục, chừa 4 px cho vòng focus. */
export function showInRow(
  el: HTMLElement,
  item: HTMLElement,
  behavior: ScrollBehavior
) {
  const row = el.getBoundingClientRect()
  const box = item.getBoundingClientRect()
  const before = box.left - row.left - 4
  const after = box.right - row.right + 4
  if (before < 0) el.scrollBy({ left: before, behavior })
  else if (after > 0) el.scrollBy({ left: after, behavior })
}
