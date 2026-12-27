"use client"

import * as React from "react"
import DownloadIcon from "@healing-icons/react/outline/download"
import FilterIcon from "@healing-icons/react/outline/filter"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { Button } from "@/registry/healing/ui/button"
import { Tour, type TourSide, type TourStep } from "@/registry/healing/ui/tour"

const STEPS: TourStep[] = [
  {
    target: "#tour-search",
    title: "Tìm nhanh",
    description: "Gõ tên đơn hoặc mã khách để lọc ngay danh sách.",
    image: (
      <div aria-hidden className="flex size-full items-center justify-center bg-brand-primary">
        <MagnifierIcon className="size-12 text-fg-brand-primary" />
      </div>
    ),
  },
  { target: "#tour-filter", title: "Bộ lọc", description: "Lọc theo trạng thái, ngày tạo và người phụ trách." },
  { target: "#tour-export", title: "Xuất dữ liệu", description: "Tải danh sách đang lọc về dạng CSV hoặc Excel." },
]

/** Thanh công cụ giả làm đích cho tour. */
function Targets({ prefix = "tour" }: { prefix?: string }) {
  return (
    <div className="flex flex-wrap gap-md">
      <Button id={`${prefix}-search`} hierarchy="secondary" size="sm" iconLeading={<MagnifierIcon />}>
        Tìm
      </Button>
      <Button id={`${prefix}-filter`} hierarchy="secondary" size="sm" iconLeading={<FilterIcon />}>
        Lọc
      </Button>
      <Button id={`${prefix}-export`} hierarchy="secondary" size="sm" iconLeading={<DownloadIcon />}>
        Xuất
      </Button>
    </div>
  )
}

/** Tour ba bước: bấm Bắt đầu, Next, Back, Done; Esc hoặc Skip kết thúc. */
export function TourBasicDemo() {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const [done, setDone] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-2xl">
      <Targets />
      <div className="flex items-center gap-xl">
        <Button
          size="sm"
          onClick={() => {
            setStep(0)
            setDone(false)
            setOpen(true)
          }}
        >
          Bắt đầu tour
        </Button>
        <p className="text-sm text-tertiary" aria-live="polite">
          {done ? "Đã xem hết tour." : null}
        </p>
      </div>
      <Tour steps={STEPS} open={open} onOpenChange={setOpen} step={step} onStepChange={setStep} onFinish={() => setDone(true)} />
    </div>
  )
}

/** Một bước, chọn cạnh đặt khung. */
export function TourSideDemo() {
  const [side, setSide] = React.useState<TourSide | null>(null)
  return (
    <div className="flex flex-col items-start gap-3xl">
      <div className="flex flex-wrap gap-md">
        {(["top", "right", "bottom", "left"] as const).map((s) => (
          <Button key={s} size="sm" hierarchy="secondary" onClick={() => setSide(s)}>
            {`side ${s}`}
          </Button>
        ))}
      </div>
      <div className="flex w-full justify-center py-5xl">
        <span id="tour-side-target" className="rounded-md bg-brand-primary px-xl py-md text-sm font-medium text-brand-secondary forced-edge">
          Phần tử đích
        </span>
      </div>
      <Tour
        open={side !== null}
        onOpenChange={(o) => !o && setSide(null)}
        showStep={false}
        showSkip={false}
        steps={[{ target: "#tour-side-target", side: side ?? "bottom", title: `Đặt ở cạnh ${side ?? "bottom"}`, description: "Thiếu chỗ thì khung tự lật sang cạnh đối diện." }]}
      />
    </div>
  )
}

const SPOT_STEPS: TourStep[] = STEPS.map((s) => ({ ...s, image: undefined, target: s.target.replace("#tour-", "#spot-") }))

/** Tour có spotlight: phủ tối trang, chừa sáng phần tử đích. */
export function TourSpotlightDemo() {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState(0)
  return (
    <div className="flex flex-col items-start gap-2xl">
      <Targets prefix="spot" />
      <Button
        size="sm"
        onClick={() => {
          setStep(0)
          setOpen(true)
        }}
      >
        Xem với spotlight
      </Button>
      <Tour steps={SPOT_STEPS} spotlight open={open} onOpenChange={setOpen} step={step} onStepChange={setStep} />
    </div>
  )
}
