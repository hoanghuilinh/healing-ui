"use client"

import * as React from "react"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/healing/ui/resizable"

import spec from "../../../../../scripts/review/resizable.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/resizable.json.
// Figma orientation=vertical là đường dọc, tức nhóm ngang trong code. Vùng 24 × 200 (ngang 200 × 24), hai vùng rộng 0.
// Hàng active: gắn data-dragging sau khi mount (trạng thái đang kéo chuột không ép được bằng CSS).
function Row({ id, vertical, active }: { id: string; vertical: boolean; active: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (active) ref.current?.querySelector("[data-slot=resizable-handle]")?.setAttribute("data-dragging", "true")
  }, [active])
  return (
    <div ref={ref} id={id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
      <ResizablePanelGroup direction={vertical ? "horizontal" : "vertical"} className={vertical ? "h-50 w-6" : "h-6 w-50"}>
        <ResizablePanel defaultSize={50} minSize={0} />
        <ResizableHandle />
        <ResizablePanel defaultSize={50} minSize={0} />
      </ResizablePanelGroup>
    </div>
  )
}

export default function ResizableReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <Row key={r.id} id={r.id} vertical={r.variants[0].orientation === "vertical"} active={r.variants[0].state === "active"} />
      ))}
    </div>
  )
}
