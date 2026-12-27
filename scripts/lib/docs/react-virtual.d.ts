// Phần của @tanstack/react-virtual 3.15 mà mẫu trong docs dùng tới (dự án không cài thư viện này). Mẫu đã chạy thử với bản thật.
import type { Key } from "react"

type VirtualItem = {
  key: Key
  index: number
  start: number
  end: number
  size: number
}

export declare function useVirtualizer<
  Scroller extends Element,
  Item extends Element,
>(options: {
  count: number
  getScrollElement: () => Scroller | null
  estimateSize: (index: number) => number
  getItemKey?: (index: number) => Key
  gap?: number
  overscan?: number
  anchorTo?: "start" | "end"
}): {
  getTotalSize: () => number
  getVirtualItems: () => VirtualItem[]
  measureElement: (item: Item | null) => void
  scrollToIndex: (
    index: number,
    options?: { align?: "start" | "center" | "end" | "auto" }
  ) => void
}
