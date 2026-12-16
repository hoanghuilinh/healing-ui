import type { Metadata } from "next"
import { CalendarIcon } from "@healing-icons/react"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { HOVER_CARD_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/healing/ui/hover-card"
import { Link } from "@/registry/healing/ui/link"

export const metadata: Metadata = { title: "Hover card" }

const ROOT_PROPS = [
  ["open, defaultOpen, onOpenChange", "mở (điều khiển hoặc không)", ""],
] as const

const TRIGGER_PROPS = [
  ["href", "liên kết thật (thẻ a); bấm vẫn đi tới trang", ""],
  ["delay, closeDelay", "chờ trước khi mở, đóng (ms)", "600, 300"],
  ["render", "đổi thẻ, ví dụ Link của Next", "a"],
] as const

const CONTENT_PROPS = [
  ["side, align", "cạnh và canh theo liên kết; thiếu chỗ thì tự lật", "bottom, center"],
  ["sideOffset", "khoảng cách tới liên kết (px)", "8"],
] as const

const CODE = `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

<HoverCard>
  <HoverCardTrigger href="/u/linh">@linh</HoverCardTrigger>
  <HoverCardContent>…hồ sơ ngắn…</HoverCardContent>
</HoverCard>`

const COMPOSITION = `HoverCard
├── HoverCardTrigger (href, delay)   ← liên kết
└── HoverCardContent (side, align)   ← thẻ xem trước`

const COMPARE: readonly ComparisonItem[] = [
  ["hover-card", "xem trước nội dung sau một liên kết (hồ sơ, trang) khi rê chuột, focus; chỉ để xem."],
  ["tooltip", "chú thích ngắn một dòng cho nút, icon."],
  ["popover", "bấm để mở; chứa thao tác, ô nhập."],
]


export default function HoverCardPage() {
  return (
    <ComponentDoc
      slug="hover-card"
      status="Aligned"
      description={
        <p>
          Thẻ xem trước hiện khi rê chuột hoặc focus vào một liên kết: hồ sơ người dùng, trang, sản phẩm. Thông tin trong thẻ
          là phần thêm; liên kết vẫn dẫn tới trang đầy đủ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Trigger là liên kết thật: bấm, Enter vẫn đi tới trang; người dùng cảm ứng, trình đọc không phụ thuộc vào thẻ.</li>
          <li>Hiện khi rê chuột (sau 600 ms) và khi focus bằng phím; rê từ liên kết lên thẻ không mất; Esc đóng (WCAG 1.4.13).</li>
          <li>Không đặt thông tin hay thao tác bắt buộc chỉ có trong thẻ: dùng Popover nếu cần bấm.</li>
        </>
      }
      comparison={<ComparisonList current="hover-card" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="profile" title="Hồ sơ" note="Khung như Popover: rộng 320, bo radius-xl, viền border-secondary, bóng lg, đệm 16. Rê chuột hoặc Tab tới liên kết.">
            <p className="text-sm text-secondary">
              Thiết kế bởi{" "}
              <HoverCard>
                <HoverCardTrigger href="#profile" render={<Link />}>
                  @hoanglinh
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="flex gap-xl">
                    <Avatar size="lg">
                      <AvatarFallback>HL</AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col gap-xs">
                      <p className="font-semibold text-primary">Hoàng Linh</p>
                      <p className="text-tertiary">Designer, BA. Dựng Healing UI: thư viện component từ design system Figma.</p>
                      <p className="flex items-center gap-xs text-xs text-tertiary">
                        <CalendarIcon aria-hidden className="size-4 text-fg-quaternary" /> Tham gia 12/2026
                      </p>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
              .
            </p>
          </Section>

          <Section level={3} id="side" title="Cạnh" note="side top · right · bottom · left; align start · center · end.">
            <div className="flex flex-wrap gap-3xl">
              {(["top", "right", "bottom", "left"] as const).map((side) => (
                <HoverCard key={side}>
                  <HoverCardTrigger href="#side" render={<Link />}>
                    {`side ${side}`}
                  </HoverCardTrigger>
                  <HoverCardContent side={side} className="w-60">
                    <p className="text-secondary">Thẻ mở ở cạnh {side}.</p>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          </Section>
        </>
      }
      api={[
        { name: "HoverCard", rows: ROOT_PROPS },
        { name: "HoverCardTrigger", rows: TRIGGER_PROPS },
        { name: "HoverCardContent", rows: CONTENT_PROPS },
      ]}
      shadcnMap={HOVER_CARD_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>Giống shadcn (Base UI Preview Card); khung theo Popover của Healing (đệm 16, bo 12), cách liên kết 8 (shadcn 4).</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma không có set Hover card: khung dùng hình Popover. Đề xuất Figma thêm set khi có thiết kế thẻ hồ sơ.</li>
        </>
      }
    />
  )
}
