"use client"

import FlagIcon from "@healing-icons/react/outline/flag"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import UserIcon from "@healing-icons/react/outline/user"

import { Step, Steps, type StepsIndicator, type StepsLayout, type StepsSize } from "@/registry/healing/ui/steps"

import spec from "../../../../../scripts/review/steps.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/steps.json. Chữ tiếng Anh như Figma.
// Đổi tên Figma sang code: icons-centered → horizontal, icons-with-text → vertical, minimal-icons-connected → minimal,
// minimal-icons → minimal connected={false}, text-with-line → line, align-left → inline; type icon, check → dot,
// featured-icon → icon. Bề rộng khung bằng biến thể Figma (desktop).
const LAYOUT: Record<string, [StepsLayout, boolean, number, number]> = {
  "icons-centered": ["horizontal", true, 1296, 1],
  "icons-with-text": ["vertical", true, 400, 2],
  "minimal-icons-connected": ["minimal", true, 1280, 2],
  "minimal-icons": ["minimal", false, 1280, 2],
  "text-with-line": ["line", true, 1280, 1],
  "align-left": ["inline", true, 1024, 1],
}
const INDICATOR: Record<string, StepsIndicator> = { icon: "dot", check: "dot", number: "number", "featured-icon": "icon", none: "dot" }
const ITEMS = [
  ["Your details", "Name and email address", UserIcon],
  ["Company details", "A few details about your company", FlagIcon],
  ["Invite your team", "Start collaborating with your team", UserIcon],
  ["Add your socials", "Share posts to your social accounts", SparkleIcon],
] as const

export default function StepsReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-2xl bg-primary p-2xl">
          {r.variants.map((v, i) => {
            const [layout, connected, width, current] = LAYOUT[v.layout]
            return (
              <div key={i} style={{ width }}>
                <Steps
                  layout={layout}
                  connected={connected}
                  indicator={INDICATOR[v.type]}
                  size={v.size as StepsSize}
                  current={current}
                  progressLabel={(n, total) => `Step ${n} of ${total}`}
                  aria-label={`Steps ${r.id} ${v.size}`}
                >
                  {ITEMS.map(([title, description, Icon]) => (
                    <Step
                      key={title}
                      title={title}
                      description={layout === "inline" ? undefined : description}
                      icon={<Icon />}
                    />
                  ))}
                </Steps>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
