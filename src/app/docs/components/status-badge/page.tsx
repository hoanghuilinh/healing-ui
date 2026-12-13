import type { Metadata } from "next"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import {
  STATUS_BADGE_STATUSES,
  StatusBadge,
} from "@/registry/healing/ui/status-badge"

export const metadata: Metadata = { title: "Status badge" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4451"

const SIZES = ["sm", "md", "lg"] as const

const PROPS = [
  [
    "status",
    "to-do · in-progress · in-review · done · blocked · cancelled",
    "to-do",
  ],
  ["size", "sm · md · lg: cao 20, 24, 28 px", "sm"],
  ["children", "Chữ thay tên trạng thái (dịch); bỏ trống: tên tiếng Anh như Figma", ""],
] as const

const INSTALL = `npx shadcn add @healing/status-badge`

const CODE = `import { StatusBadge } from "@/components/ui/status-badge"

<StatusBadge status="in-progress" />
<StatusBadge status="done" size="md" />
<StatusBadge status="in-progress">Đang làm</StatusBadge>   // dịch tên trạng thái`

export default function StatusBadgePage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Status badge</h1>
          <span className="rounded-full border border-success-subtle bg-success-primary px-md py-xxs text-sm font-medium text-success-primary">
            Stable
          </span>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Trạng thái công việc có tiến độ, dùng trong bảng việc, danh sách
          task, thẻ dự án. Trạng thái chung không theo tiến độ thì dùng Badge.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Status badge
          </a>{" "}
          trong Figma.
        </p>
      </header>

      <Section
        id="status"
        title="Status"
        note="Vòng rỗng, cung 25%, cung 50%, tròn đặc cho 4 bước tiến độ; blocked, cancelled dùng icon."
      >
        <div className="flex flex-wrap items-center gap-md">
          {STATUS_BADGE_STATUSES.map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
        </div>
      </Section>

      <Section
        id="size"
        title="Size"
        note="Cao 20, 24, 28 px. md và lg cùng icon 16 px, cùng cỡ chữ; lg rộng padding hơn."
      >
        <div className="flex flex-col gap-md">
          {SIZES.map((size) => (
            <div key={size} className="flex flex-wrap items-center gap-md">
              <code className="w-12 font-mono text-sm text-tertiary">
                {size}
              </code>
              {STATUS_BADGE_STATUSES.map((s) => (
                <StatusBadge key={s} status={s} size={size} />
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="label"
        title="Đổi chữ"
        note="children thay tên trạng thái (dịch); icon và màu vẫn theo status."
      >
        <div className="flex flex-wrap items-center gap-md">
          <StatusBadge status="to-do">Cần làm</StatusBadge>
          <StatusBadge status="in-progress">Đang làm</StatusBadge>
          <StatusBadge status="done">Xong</StatusBadge>
        </div>
      </Section>

      <Section id="install" title="Cài đặt">
        <CodeBlock code={INSTALL} />
      </Section>

      <Section id="usage" title="Cách dùng">
        <CodeBlock code={CODE} />
        <PropsTable caption="Props của StatusBadge" rows={PROPS} />
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Icon tiến độ vẽ bằng CSS (vòng và quạt) đúng hình ellipse trong
            Figma; blocked, cancelled dùng icon ban, circle-xmark của bộ
            [HL] Icons.
          </li>
          <li>
            Figma không có text property cho chữ (một property dùng chung giá
            trị mặc định cho cả 18 biến thể, sẽ làm mất tên từng trạng thái;
            FB-33): trong Figma đổi chữ bằng cách sửa thẳng lớp chữ của
            instance. Code dùng <code>children</code>.
          </li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            Chữ là tên trạng thái; icon aria-hidden. Không dựa vào màu hay hình
            cung (WCAG 1.4.1).
          </li>
          <li>
            Trong bảng: đặt badge trong ô của cột Trạng thái để trình đọc màn
            hình đọc kèm tên cột.
          </li>
        </ul>
      </Section>
    </div>
  )
}
