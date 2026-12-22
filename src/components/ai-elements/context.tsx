"use client"

import { Button } from "@/registry/healing/ui/button"
import {
  DescriptionList,
  DescriptionListItem,
} from "@/registry/healing/ui/description-list"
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

/** Phần ngữ cảnh đã dùng: nút hiện phần trăm, bấm để xem chi tiết. Từ 75% đổi sang màu cảnh báo. */
export function ContextDemo() {
  const used = Object.values(USAGE).reduce((sum, tokens) => sum + tokens, 0)
  const percent = Math.round((used / LIMIT) * 100)
  const tone = percent >= 95 ? "error" : percent >= 75 ? "warning" : "brand"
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
        <Progress
          aria-label="Context used"
          size="sm"
          tone={tone}
          value={percent}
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
