import type { Metadata } from "next"
import {
  BellIcon,
  DotsIcon,
  GearIcon,
  PenIcon,
  PlusIcon,
  TrashIcon,
} from "@healing-icons/react"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { Badge } from "@/registry/healing/ui/badge"
import { IconButton } from "@/registry/healing/ui/icon-button"

export const metadata: Metadata = { title: "Icon button" }

const FIGMA =
  "https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16830-14762"

const HIERARCHIES = [
  "primary",
  "primary-neutral",
  "secondary",
  "secondary-brand",
  "secondary-subtle",
  "tertiary",
  "tertiary-brand",
  "elevated",
] as const
const DANGER = ["primary", "secondary", "secondary-subtle", "tertiary"] as const
const SIZES = ["2xs", "xs", "sm", "md", "lg", "xl"] as const

const PROPS = [
  ["icon", "ReactNode: icon từ @healing-icons/react (bắt buộc)", ""],
  ["accessibleLabel", "string: tên đọc, thành aria-label (bắt buộc)", ""],
  ["hierarchy", "12 giá trị như Button", "primary"],
  [
    "tone",
    "default · danger (chỉ primary, secondary, secondary-subtle, tertiary)",
    "default",
  ],
  ["size", "2xs · xs · sm · md · lg · xl", "md (Figma 2xs)"],
  ["dot", "boolean: chấm đỏ báo có mới", "false"],
  [
    "count",
    "number: số đếm; trên 99 ghi 99+; có count thì không hiện dot",
    "không có",
  ],
  ["loading", "boolean: spinner thay icon, chặn bấm, vẫn giữ focus", "false"],
  ["disabled", "boolean", "false"],
] as const

const INSTALL = `npx shadcn add @healing/icon-button`

const CODE = `import { IconButton } from "@/components/ui/icon-button"
import { BellIcon, TrashIcon } from "@healing-icons/react"

<IconButton icon={<TrashIcon />} accessibleLabel="Delete" hierarchy="tertiary" />
<IconButton
  icon={<BellIcon />}
  accessibleLabel="Notifications, 3 unread"
  hierarchy="secondary"
  count={3}
/>`

export default function IconButtonPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <h1 className="text-display-sm font-semibold">Icon button</h1>
          <Badge color="blue">Aligned</Badge>
        </div>
        <p className="max-w-prose text-md text-tertiary">
          Nút chỉ có icon, cho thao tác quen thuộc trên thanh công cụ, hàng
          trong bảng, thẻ. Cùng hierarchy, tone, size với Button. Tên khác:
          Icon-only button.
        </p>
        <p className="text-sm text-tertiary">
          Nguồn:{" "}
          <a
            className="text-brand-secondary underline underline-offset-2"
            href={FIGMA}
          >
            Icon button trong Figma
          </a>
          . Kích thước mặc định trong code là{" "}
          <code className="font-mono">md</code>, như Button.
        </p>
      </header>

      <Section
        id="hierarchy"
        title="Hierarchy"
        note="Rê chuột, nhấn và dùng phím Tab để xem hover, active, focus. Hay dùng nhất: tertiary, secondary."
      >
        <div className="flex flex-wrap items-center gap-md">
          {HIERARCHIES.map((h) => (
            <span key={h} className="flex flex-col items-center gap-xs">
              <IconButton
                hierarchy={h}
                icon={<PlusIcon />}
                accessibleLabel={`Add (${h})`}
              />
              <code className="font-mono text-xs text-tertiary">{h}</code>
            </span>
          ))}
        </div>
      </Section>

      <Section
        id="on-media"
        title="Trên ảnh, video, nội dung cuộn"
        note="overlay mặc định cho mọi ảnh; overlay-light cho ảnh sáng; overlay-ghost chỉ trên lớp phủ tối có sẵn; glass cho thanh nổi."
      >
        <div className="grid gap-xl tablet:grid-cols-2">
          <div className="flex flex-wrap items-center gap-md rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
            <IconButton
              hierarchy="overlay"
              icon={<PenIcon />}
              accessibleLabel="Edit (overlay)"
            />
            <IconButton
              hierarchy="overlay-ghost"
              icon={<DotsIcon />}
              accessibleLabel="More (overlay-ghost)"
            />
          </div>
          <div className="flex flex-wrap items-center gap-md rounded-xl bg-(image:--gradient-neutral-50-200-180deg) p-3xl">
            <IconButton
              hierarchy="overlay-light"
              icon={<PenIcon />}
              accessibleLabel="Edit (overlay-light)"
            />
            <IconButton
              hierarchy="glass"
              icon={<DotsIcon />}
              accessibleLabel="More (glass)"
            />
          </div>
        </div>
      </Section>

      <Section
        id="tone"
        title="Tone danger"
        note="Thao tác phá huỷ. Tên đọc nói rõ đối tượng: Delete row, không chỉ Delete."
      >
        <div className="flex flex-wrap items-center gap-md">
          {DANGER.map((h) => (
            <IconButton
              key={h}
              hierarchy={h}
              tone="danger"
              icon={<TrashIcon />}
              accessibleLabel={`Delete (${h})`}
            />
          ))}
        </div>
      </Section>

      <Section
        id="size"
        title="Size"
        note="Vuông 28, 32, 36, 40, 44, 48 px, cùng chiều cao với Button cùng size. Icon 16 px ở 2xs, xs; 20 px từ sm."
      >
        <div className="flex flex-wrap items-end gap-md">
          {SIZES.map((s) => (
            <span key={s} className="flex flex-col items-center gap-xs">
              <IconButton
                size={s}
                hierarchy="secondary"
                icon={<GearIcon />}
                accessibleLabel={`Settings (${s})`}
              />
              <code className="font-mono text-xs text-tertiary">{s}</code>
            </span>
          ))}
        </div>
      </Section>

      <Section
        id="indicator"
        title="Chấm và số đếm"
        note="dot: Dot md error có viền tách; count: Count badge sm error solid có viền tách. Nghĩa của chấm và số phải nằm trong accessibleLabel."
      >
        <div className="flex flex-col gap-xl">
          <div className="flex flex-wrap items-end gap-md">
            {SIZES.map((s) => (
              <IconButton
                key={s}
                size={s}
                hierarchy="secondary"
                icon={<BellIcon />}
                accessibleLabel="Notifications, new"
                dot
              />
            ))}
          </div>
          <div className="flex flex-wrap items-end gap-md">
            {SIZES.map((s) => (
              <IconButton
                key={s}
                size={s}
                hierarchy="secondary"
                icon={<BellIcon />}
                accessibleLabel="Notifications, 3 unread"
                count={3}
              />
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="state"
        title="Disabled, loading"
        note="loading: spinner thay icon, vẫn giữ focus, tên đọc giữ nguyên."
      >
        <div className="flex flex-wrap items-center gap-md">
          <IconButton icon={<PlusIcon />} accessibleLabel="Add" disabled />
          <IconButton
            hierarchy="secondary"
            icon={<PlusIcon />}
            accessibleLabel="Add"
            disabled
          />
          <IconButton icon={<PlusIcon />} accessibleLabel="Add" loading />
          <IconButton
            hierarchy="secondary"
            icon={<PlusIcon />}
            accessibleLabel="Add"
            loading
          />
        </div>
      </Section>

      <Section id="install" title="Cài đặt">
        <CodeBlock code={INSTALL} />
      </Section>

      <Section id="usage" title="Cách dùng">
        <CodeBlock code={CODE} />
        <PropsTable caption="Props của IconButton" rows={PROPS} />
      </Section>

      <Section id="figma-diff" title="Khác Figma">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            showDot thành <code className="font-mono">dot</code>; showBadge và
            số trong Count badge gộp thành{" "}
            <code className="font-mono">count</code>: có số là hiện.
          </li>
          <li>
            Bật cả hai thì chỉ hiện số đếm (Figma cho bật cả hai, chồng lên
            nhau).
          </li>
          <li>
            Số dài (99+) giãn sang phải và bị cắt ở mép nút, giữ như Figma
            (FB-37, đã chấp nhận).
          </li>
          <li>Tooltip chưa gắn sẵn: sẽ thêm khi có component Tooltip.</li>
        </ul>
      </Section>

      <Section id="a11y" title="Trợ năng">
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>
            accessibleLabel bắt buộc, thành aria-label. Icon, chấm, số đếm ẩn
            với trình đọc màn hình: ghi nghĩa vào tên (Notifications, 3 unread).
          </li>
          <li>
            Nên kèm Tooltip cùng chữ với accessibleLabel cho người dùng chuột.
          </li>
          <li>
            Nút bật tắt (ghim, tắt tiếng): thêm aria-pressed, tên giữ nguyên.
          </li>
          <li>Vùng bấm nhỏ nhất 28 px, đạt WCAG 2.5.8 (24 px).</li>
          <li>loading: aria-busy, vẫn giữ focus, tên giữ nguyên.</li>
        </ul>
      </Section>
    </div>
  )
}
