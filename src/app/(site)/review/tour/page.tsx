"use client"

import * as React from "react"
import ImageIcon from "@healing-icons/react/outline/image"

import { Tour, type TourSide } from "@/registry/healing/ui/tour"

import spec from "../../../../../scripts/review/tour.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/tour.json.
// Mỗi hàng có một điểm neo 0 × 0 đặt sao cho khung (rộng 320) nằm gọn trong hàng với lề 12, mũi tên chạm điểm neo.
// Khung nằm trong portal nên hàng tự đo chiều cao khung; bước 2 trên 4 để hiện đủ Skip, Back, Next như Figma.
// Hàng xếp lưới để cả trang vừa khung chụp 1600 × 900: Tour cuộn tới đích khi mở, trang cuộn thì khung nổi chạy theo trễ.
const DESC = "Description text goes here. It can wrap onto more lines when the content needs more room."
type RowSpec = { id: string; variants: { placement: string }[]; props?: { showImage?: boolean; showClose?: boolean } }

/** Tên để tìm bong bóng của từng hàng, không phải class của Tailwind. */
const tourClass = (id: string) => "review-" + id

function Row({ row }: { row: RowSpec }) {
  const side = row.variants[0].placement as TourSide
  const image = row.props?.showImage !== false
  const [h, setH] = React.useState(342)
  React.useEffect(() => {
    let ro: ResizeObserver | undefined
    const timer = window.setInterval(() => {
      const el = document.querySelector<HTMLElement>(`.${tourClass(row.id)}`)
      if (!el) return
      window.clearInterval(timer)
      // Khung tự đưa focus vào nút Next khi mở: bỏ focus để ảnh không có vòng focus.
      ;(document.activeElement as HTMLElement | null)?.blur()
      ro = new ResizeObserver(() => setH(el.offsetHeight))
      ro.observe(el)
      setH(el.offsetHeight)
    }, 20)
    return () => {
      window.clearInterval(timer)
      ro?.disconnect()
    }
  }, [row.id])
  const W = 344
  const H = h + 24
  const pos =
    side === "top"
      ? { left: W / 2, top: H }
      : side === "bottom"
        ? { left: W / 2, top: 0 }
        : side === "left"
          ? { left: W, top: H / 2 }
          : { left: 0, top: H / 2 }
  const step = {
    title: "Title",
    description: DESC,
    side,
    image: image ? (
      <div className="flex size-full items-center justify-center">
        <ImageIcon className="size-8 text-fg-quaternary" />
      </div>
    ) : undefined,
  }
  const steps = [0, 1, 2, 3].map(() => ({ ...step, target: `#anchor-${row.id}` }))
  return (
    <div id={row.id} data-review-row className="relative bg-primary" style={{ width: W, height: H }}>
      <span id={`anchor-${row.id}`} className="absolute size-0" style={pos} />
      <Tour
        className={tourClass(row.id)}
        steps={steps}
        open
        step={1}
        spotlight={false}
        showClose={row.props?.showClose !== false}
        labels={{ step: () => "1 of 4" }}
      />
    </div>
  )
}

export default function TourReview() {
  return (
    <div className="flex max-w-[1100px] flex-wrap items-start gap-xl p-xl">
      {(spec.rows as RowSpec[]).map((r) => (
        <Row key={r.id} row={r} />
      ))}
    </div>
  )
}
