"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Đếm ngược trong Promo banner (Figma type countdown): ô số 28 x 24, cách chữ đơn vị 6, các cặp cách nhau 8. Còn hơn một ngày
// thì thêm ô ngày. role="timer" không tự đọc từng giây; chỉ các mốc lớn và lúc hết giờ mới được đọc.
// Trên máy chủ chưa biết giờ của người xem: ô số để trống, giữ nguyên bề rộng tới khi trang chạy.

const UNITS = [
  { label: "days", name: "day", seconds: 86_400 },
  { label: "hrs", name: "hour", seconds: 3_600 },
  { label: "mins", name: "minute", seconds: 60 },
  { label: "secs", name: "second", seconds: 1 },
]

const MILESTONES = [
  { at: 3_600, text: "1 hour left" },
  { at: 600, text: "10 minutes left" },
  { at: 60, text: "1 minute left" },
]
/** Mỗi mốc giữ trong 5 giây: đủ để trình đọc đọc, mở trang giữa hai mốc thì không đọc gì. */
const MILESTONE_SECONDS = 5

const seconds = (date: Date) => Math.floor(date.getTime() / 1000)
const now = () => seconds(new Date())
// Xem đồng hồ bốn lần mỗi giây để không bỏ sót giây nào; số giây chưa đổi thì không vẽ lại.
const subscribe = (check: () => void) => {
  const id = window.setInterval(check, 250)
  return () => window.clearInterval(id)
}

type CountdownProps = {
  /** Giờ kết thúc dạng ISO có múi giờ ("2027-01-15T17:00:00Z"), hoặc hàm tính theo giờ người xem (chạy một lần ở trình duyệt). */
  endsAt: string | (() => Date)
  endedText?: string
}

export function Countdown({
  endsAt,
  endedText = "This offer has ended.",
}: CountdownProps) {
  const current = React.useSyncExternalStore(subscribe, now, () => null)
  const ready = current !== null
  const end = React.useMemo(() => {
    if (!ready) return 0
    return seconds(typeof endsAt === "function" ? endsAt() : new Date(endsAt))
  }, [ready, endsAt])
  const left = ready ? Math.max(0, end - current) : null
  const ended = left === 0
  const milestone = MILESTONES.find(
    ({ at }) => left !== null && left <= at && left > at - MILESTONE_SECONDS
  )
  const units = UNITS.filter(
    ({ name }) => name !== "day" || (left ?? 0) >= UNITS[0].seconds
  )

  return (
    <div data-slot="countdown">
      {!ended && (
        <div role="timer" className="flex items-center gap-md">
          {units.map((unit, i) => {
            const above = units[i - 1]?.seconds ?? Infinity
            const value =
              left === null ? null : Math.floor((left % above) / unit.seconds)
            return (
              <span key={unit.name} className="flex items-center gap-sm">
                <span className="flex h-6 min-w-7 items-center justify-center rounded-sm bg-primary px-xs text-xs font-medium text-primary tabular-nums shadow-xs inset-ring-1 inset-ring-(--color-border-primary) in-data-[theme=brand]:bg-transparent in-data-[theme=brand]:text-primary-on-brand in-data-[theme=brand]:inset-ring-(--color-utility-brand-500-alt)">
                  {value}
                </span>
                <span
                  aria-hidden="true"
                  className="text-tertiary in-data-[theme=brand]:text-tertiary-on-brand"
                >
                  {unit.label}
                </span>
                <span className="sr-only">
                  {value === 1 ? unit.name : `${unit.name}s`}
                </span>
              </span>
            )
          })}
        </div>
      )}
      <p role="status" className={cn(ended ? "font-medium" : "sr-only")}>
        {ended ? endedText : milestone?.text}
      </p>
    </div>
  )
}
