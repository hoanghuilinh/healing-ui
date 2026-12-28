import * as React from "react"

import { smoothScroll } from "@/registry/healing/lib/media-query"
import { isRtl } from "@/registry/healing/lib/rtl"
import { watchSize } from "@/registry/healing/lib/watch-size"

// Hàng ngang dài hơn khung (tab, chú thích biểu đồ) có nút tới lui: đang ở đầu hay cuối hàng, bấm một lần thì đi bao xa.
// Đầu và cuối theo chiều chữ: viết từ phải sang trái thì đầu hàng ở bên phải và scrollLeft đi về số âm.

type RowEdges = {
  /** null: chưa đo (HTML từ máy chủ). Khi đó vẫn để hàng cuộn được, trang không tràn trước khi JavaScript chạy. */
  overflow: boolean | null
  start: boolean
  end: boolean
  /** Viết từ phải sang trái: đầu hàng ở bên phải. */
  rtl: boolean
}

/**
 * Hàng có dài hơn khung không, đang chạm đầu hay cuối. Đo lại khi content (nội
 * dung của hàng) đổi, và khi remount đổi: hàng dựng lại thành phần tử mới mà
 * nội dung vẫn là phần tử React cũ thì chỉ content là chưa đủ.
 */
export function useRowEdges(
  ref: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  content: unknown,
  remount?: unknown
): RowEdges {
  const [edges, setEdges] = React.useState<RowEdges>({
    overflow: null,
    start: true,
    end: true,
    rtl: false,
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
        rtl: isRtl(el),
      }
      setEdges((now) =>
        now.overflow === next.overflow &&
        now.start === next.start &&
        now.end === next.end &&
        now.rtl === next.rtl
          ? now
          : next
      )
    }
    // Theo dõi cả từng mục: chữ, số đếm đổi thì bề rộng hàng đổi mà khung không đổi.
    const stop = watchSize(update, [el, ...el.children])
    el.addEventListener("scroll", update, { passive: true })
    return () => {
      stop()
      el.removeEventListener("scroll", update)
    }
  }, [ref, enabled, content, remount])
  return edges
}

/** Cuộn hàng về đầu (-1) hoặc về cuối (1), mỗi lần 80% khung. Phần còn lại ngắn hơn khung thì cuộn hết, khỏi bấm thêm một lần. */
export function scrollRow(el: HTMLElement, direction: -1 | 1) {
  const room = el.clientWidth
  const passed = Math.abs(el.scrollLeft)
  const rest = direction < 0 ? passed : el.scrollWidth - room - passed
  const forward = isRtl(el) ? -1 : 1
  el.scrollBy?.({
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
  // Viết từ phải sang trái, hàng rộng lẻ điểm ảnh: Chrome cho cuộn quá đầu hàng 1 px.
  const rest = isRtl(el) ? -el.scrollLeft : after
  if (before < 0) el.scrollBy?.({ left: before, behavior })
  else if (after > 0) el.scrollBy?.({ left: Math.min(after, rest), behavior })
}
