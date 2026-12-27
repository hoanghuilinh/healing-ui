import SparkleIcon from "@healing-icons/react/outline/sparkle"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

// Hình minh hoạ của bốn thẻ "Trong thư viện có gì": vẽ bằng token nên đổi theo sáng tối, không phải ảnh. Trang trí, trình đọc bỏ qua.

const FRAME =
  "flex h-36 items-center justify-center overflow-hidden rounded-xl bg-secondary p-xl"
const LINE = "h-1.5 rounded-full bg-quaternary"

export function ComponentsGlimpse() {
  return (
    <div aria-hidden="true" className={cn(FRAME, "flex-col gap-lg")}>
      <div className="flex gap-md">
        <span className={buttonVariants({ size: "sm" })}>Lưu</span>
        <span
          className={buttonVariants({ size: "sm", hierarchy: "secondary" })}
        >
          Huỷ
        </span>
      </div>
      <div className="flex gap-sm">
        <Badge color="success" dot>
          Đang chạy
        </Badge>
        <Badge color="purple">Mới</Badge>
      </div>
    </div>
  )
}

export function BlocksGlimpse() {
  return (
    <div aria-hidden="true" className={cn(FRAME, "items-end pb-0")}>
      <div className="flex h-full w-full max-w-60 flex-col gap-lg rounded-t-lg border border-b-0 border-secondary bg-primary p-md">
        <div className="flex items-center gap-sm">
          <span className="size-3 rounded-full bg-brand-solid" />
          <span className={cn(LINE, "w-8")} />
          <span className={cn(LINE, "w-8")} />
          <span className="ms-auto h-3 w-8 rounded-full bg-brand-solid" />
        </div>
        <div className="flex flex-col items-center gap-sm">
          <span className="h-2.5 w-3/5 rounded-full bg-inverse-solid" />
          <span className={cn(LINE, "w-2/5")} />
        </div>
        <div className="grid flex-1 grid-cols-3 gap-sm">
          <span className="rounded-t-md bg-tertiary" />
          <span className="rounded-t-md bg-tertiary" />
          <span className="rounded-t-md bg-tertiary" />
        </div>
      </div>
    </div>
  )
}

const BARS = [
  [34, 18],
  [42, 20],
  [38, 26],
  [52, 22],
  [48, 30],
  [60, 28],
  [66, 32],
]

// Như biểu đồ thật: giữ từ trái sang phải ở trang viết từ phải sang trái.
export function ChartsGlimpse() {
  return (
    <div aria-hidden="true" dir="ltr" className={cn(FRAME, "items-end gap-md")}>
      {BARS.map(([first, second], i) => (
        <div
          key={i}
          className="flex h-full max-w-6 flex-1 flex-col justify-end gap-xxs"
        >
          <span
            style={{ height: `${second}%` }}
            className="rounded-t-xs bg-(--color-chart-2) forced-colors:bg-[GrayText]"
          />
          <span
            style={{ height: `${first}%` }}
            className="rounded-b-xs bg-(--color-chart-1) forced-colors:bg-[CanvasText]"
          />
        </div>
      ))}
    </div>
  )
}

export function AssistantGlimpse() {
  return (
    <div
      aria-hidden="true"
      className={cn(FRAME, "flex-col items-stretch gap-xl")}
    >
      <span className="h-7 w-3/5 self-end rounded-lg bg-brand-solid" />
      <div className="flex gap-md">
        <SparkleIcon className="size-5 shrink-0 text-fg-brand-secondary" />
        <div className="flex flex-1 flex-col gap-md pt-xs">
          <span className={cn(LINE, "w-full")} />
          <span className={cn(LINE, "w-11/12")} />
          <span className={cn(LINE, "w-3/5")} />
        </div>
      </div>
    </div>
  )
}
