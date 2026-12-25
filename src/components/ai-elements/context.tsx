"use client"

import { Button } from "@/registry/healing/ui/button"
import {
  DescriptionList,
  DescriptionListItem,
} from "@/registry/healing/ui/description-list"
import { Meter, type MeterZone } from "@/registry/healing/ui/meter"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"
import { Progress } from "@/registry/healing/ui/progress"

const LIMIT = 128_000
const USAGE = { Input: 78_420, Output: 11_260, Reasoning: 9_800 }
const format = (tokens: number) =>
  `${(tokens / 1000).toFixed(1).replace(/\.0$/, "")}k`
const ZONES = [
  { to: 74, tone: "brand", label: "Plenty left" },
  { to: 94, tone: "warning", label: "Running low" },
  { to: 100, tone: "error", label: "Almost full" },
] as const satisfies readonly MeterZone[]

/** Phần ngữ cảnh đã dùng: nút hiện phần trăm, bấm để xem chi tiết. Từ 75% đổi sang màu cảnh báo. */
export function ContextDemo() {
  const used = Object.values(USAGE).reduce((sum, tokens) => sum + tokens, 0)
  const percent = Math.round((used / LIMIT) * 100)
  const { tone } = ZONES.find((zone) => percent <= zone.to) ?? ZONES[2]
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            size="sm"
            hierarchy="tertiary"
            aria-label={`${percent}% of context used`}
          />
        }
      >
        <span aria-hidden="true" className="inline-flex items-center gap-xs">
          <Progress shape="circle" size="3xs" tone={tone} value={percent} />
          of context used
        </span>
      </PopoverTrigger>
      <PopoverContent align="start">
        <div className="flex items-baseline justify-between gap-md">
          <PopoverTitle>Context</PopoverTitle>
          <span className="text-sm text-tertiary tabular-nums">
            {format(used)} of {format(LIMIT)}
          </span>
        </div>
        <Meter
          shape="bar"
          size="sm"
          label="Context used"
          labelPosition="none"
          value={percent}
          zones={ZONES}
        />
        <DescriptionList layout="justified" divider={false}>
          {Object.entries(USAGE).map(([label, tokens]) => (
            <DescriptionListItem key={label} label={label}>
              {format(tokens)}
            </DescriptionListItem>
          ))}
        </DescriptionList>
        {tone !== "brand" && (
          <p className="text-sm text-secondary">
            Start a new chat soon to keep answers accurate.
          </p>
        )}
      </PopoverContent>
    </Popover>
  )
}
