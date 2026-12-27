"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

import spec from "../../../../../scripts/review/popover.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/popover.json.
// Khung nổi nằm trong portal nên hàng tự đo chiều cao khung (cộng padding 12) để ảnh chụp hàng chứa đủ khung;
// nút mở là điểm 0 × 0 ở giữa mép trên, khung mở ngay dưới (sideOffset 0), không nhận focus khi mở.
const DESC = "Description text goes here. It can wrap onto more lines when the content needs more room."

function Row({ id, arrow, footer }: { id: string; arrow: boolean; footer: boolean }) {
  const [h, setH] = React.useState(166)
  // Khung trong portal mount sau hàng: dò tới khi có rồi theo dõi chiều cao.
  React.useEffect(() => {
    let ro: ResizeObserver | undefined
    const timer = window.setInterval(() => {
      const el = document.querySelector<HTMLElement>(`[data-review-popup="${id}"]`)
      if (!el) return
      window.clearInterval(timer)
      ro = new ResizeObserver(() => setH(el.offsetHeight))
      ro.observe(el)
      setH(el.offsetHeight)
    }, 20)
    return () => {
      window.clearInterval(timer)
      ro?.disconnect()
    }
  }, [id])
  return (
    <div id={id} data-review-row className="relative bg-primary" style={{ width: 344, height: h + 24 }}>
      <Popover open>
        <PopoverTrigger nativeButton={false} render={<span className="absolute top-xl left-[172px] size-0" />} />
        <PopoverContent data-review-popup={id} arrow={arrow} sideOffset={0} initialFocus={false}>
          <PopoverHeader>
            <PopoverTitle>Title</PopoverTitle>
            <PopoverClose />
          </PopoverHeader>
          <PopoverDescription>{DESC}</PopoverDescription>
          {footer ? (
            <PopoverFooter>
              <Button hierarchy="secondary" size="sm">
                Cancel
              </Button>
              <Button size="sm">Share</Button>
            </PopoverFooter>
          ) : null}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default function PopoverReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <Row
          key={r.id}
          id={r.id}
          arrow={r.variants[0].arrow !== "none"}
          footer={(r as { props?: { showFooter?: boolean } }).props?.showFooter !== false}
        />
      ))}
    </div>
  )
}
