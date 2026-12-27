"use client"

import * as React from "react"

import { Tooltip, TooltipContent, TooltipTrigger, type TooltipVariant } from "@/registry/healing/ui/tooltip"

import spec from "../../../../../scripts/review/tooltip.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tooltip.json.
// Khung tooltip nằm trong portal nên hàng tự đo khung rồi đặt kích thước (padding 12 như Figma, cộng 6 px mũi tên);
// trigger là điểm 0 × 0 ngay đỉnh mũi tên (sideOffset 6) hoặc sát mép khung khi không có mũi tên (sideOffset 0).
const DESC =
  "Description text goes here. It can wrap to more lines when the content needs more space, so keep it short, clear and easy to scan for readers."

type RowSpec = (typeof spec.rows)[number] & { props?: { showShortcut?: boolean } }

function Row({ r }: { r: RowSpec }) {
  const v = r.variants[0]
  const arrow = v.arrow !== "none"
  const left = v.arrow === "left"
  const [size, setSize] = React.useState({ w: 64, h: 32 })
  React.useEffect(() => {
    let ro: ResizeObserver | undefined
    const timer = window.setInterval(() => {
      const el = document.querySelector<HTMLElement>(`[data-review-popup="${r.id}"]`)
      if (!el) return
      window.clearInterval(timer)
      const read = () => setSize({ w: el.offsetWidth, h: el.offsetHeight })
      ro = new ResizeObserver(read)
      ro.observe(el)
      read()
    }, 20)
    return () => {
      window.clearInterval(timer)
      ro?.disconnect()
    }
  }, [r.id])
  // Hàng đổi cỡ làm các hàng dưới dời chỗ: báo resize để Base UI đặt lại vị trí mọi tooltip.
  React.useEffect(() => {
    window.dispatchEvent(new Event("resize"))
  }, [size])
  const a = arrow ? 6 : 0
  const w = size.w + 24 + (left ? a : 0)
  const h = size.h + 24 + (left ? 0 : a)
  // Điểm neo: mũi tên dưới thì ở giữa mép dưới khung (+6); mũi tên trái thì giữa mép trái (-6); không mũi tên thì mép dưới khung.
  const anchor = left
    ? { left: 12, top: 12 + size.h / 2 }
    : { left: 12 + size.w / 2, top: 12 + size.h + a }
  return (
    <div id={r.id} data-review-row className="relative bg-primary" style={{ width: w, height: h }}>
      <Tooltip open>
        <TooltipTrigger render={<span className="absolute size-0" style={anchor} />} />
        <TooltipContent
          data-review-popup={r.id}
          variant={v.style as TooltipVariant}
          arrow={arrow}
          side={left ? "right" : "top"}
          sideOffset={a}
          description={v.supportingText === "true" ? DESC : undefined}
          shortcut={r.props?.showShortcut ? "⌘K" : undefined}
          className="data-starting-style:scale-100 data-starting-style:opacity-100"
        >
          Tooltip
        </TooltipContent>
      </Tooltip>
    </div>
  )
}

export default function TooltipReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <Row key={r.id} r={r as RowSpec} />
      ))}
    </div>
  )
}
