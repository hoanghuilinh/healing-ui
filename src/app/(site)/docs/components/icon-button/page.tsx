import BellIcon from "@healing-icons/react/outline/bell"
import DotsIcon from "@healing-icons/react/outline/dots"
import GearIcon from "@healing-icons/react/outline/gear"
import PenIcon from "@healing-icons/react/outline/pen"
import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"

import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { IconButton } from "@/registry/healing/ui/icon-button"

export const metadata = docMetadata("/docs/components/icon-button")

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
const TACTILE_TONES = ["default", "neutral", "success", "danger"] as const

const PROPS = [
  ["icon", "ReactNode: icon từ @healing-icons/react (bắt buộc)", ""],
  ["accessibleLabel", "string: tên đọc, thành aria-label (bắt buộc)", ""],
  ["hierarchy", "13 giá trị như Button (gồm tactile)", "primary"],
  [
    "tone",
    "default · danger (chỉ primary, secondary, secondary-subtle, tertiary, tactile) · neutral · success (chỉ tactile)",
    "default",
  ],
  ["size", "2xs · xs · sm · md · lg · xl", "md (Figma 2xs)"],
  ["dot", "boolean: chấm đỏ báo có mới", "false"],
  [
    "count",
    "number: số đếm; trên 99 ghi 99+; có count thì không hiện dot",
    "không có",
  ],
  [
    "tooltip",
    "true: hiện accessibleLabel khi rê chuột, focus · chuỗi: hiện chữ đó · false: tắt, khi đã bọc Tooltip riêng",
    "true",
  ],
  ["loading", "boolean: spinner thay icon, chặn bấm, vẫn giữ focus", "false"],
  ["disabled", "boolean", "false"],
] as const

const CODE = `import { IconButton } from "@/components/ui/icon-button"
import BellIcon from "@healing-icons/react/outline/bell"
import TrashIcon from "@healing-icons/react/outline/trash"

<IconButton
  icon={<TrashIcon />}
  accessibleLabel="Delete"
  hierarchy="tertiary"
/>
<IconButton
  icon={<BellIcon />}
  accessibleLabel="Notifications, 3 unread"
  hierarchy="secondary"
  count={3}
/>`

export default function IconButtonPage() {
  return (
    <ComponentDoc
      slug="icon-button"
      status="Stable"
      figmaNodeId="16830-14762"
      description={
        <p>
          Nút chỉ có icon, cho thao tác quen thuộc trên thanh công cụ, hàng
          trong bảng, thẻ. Cùng hierarchy, tone, size với Button.
         Kích thước mặc định trong code là <code className="font-mono">md</code>, như Button.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
                  accessibleLabel bắt buộc, thành aria-label. Icon, chấm, số đếm ẩn
                  với trình đọc màn hình: ghi nghĩa vào tên (Notifications, 3 unread).
                </li>
                <li>
                  Tooltip cùng chữ với accessibleLabel có sẵn cho người dùng chuột và bàn phím.
                </li>
                <li>
                  Nút bật tắt (ghim, tắt tiếng): thêm aria-pressed, tên giữ nguyên.
                </li>
                <li>Vùng bấm nhỏ nhất 28 px, đạt WCAG 2.5.8 (24 px).</li>
                <li>loading: aria-busy, vẫn giữ focus, tên giữ nguyên.</li>
        </>
      }
      examples={
        <>
            <Section level={3}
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

            <Section level={3}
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

            <Section level={3}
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

            <Section level={3}
              id="tactile"
              title="Tactile"
              note="Nút tròn nổi khối (Figma Tactile icon button), đi cùng Button tactile. tone chọn màu: default (brand), neutral, success, danger."
            >
              <div className="flex flex-wrap items-center gap-md">
                {TACTILE_TONES.map((t) => (
                  <IconButton
                    key={t}
                    hierarchy="tactile"
                    tone={t}
                    icon={<PlusIcon />}
                    accessibleLabel={`Add (${t})`}
                  />
                ))}
              </div>
              <div className="mt-xl flex flex-wrap items-end gap-md">
                {SIZES.map((s) => (
                  <IconButton
                    key={s}
                    hierarchy="tactile"
                    size={s}
                    icon={<PlusIcon />}
                    accessibleLabel={`Add (${s})`}
                  />
                ))}
              </div>
            </Section>

            <Section level={3}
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

            <Section level={3}
              id="indicator"
              title="Chấm và số đếm"
              note="dot: Dot md error có viền tách; count: Count badge sm error solid có viền tách, số từ hai chữ số giãn sang phải, trên 99 ghi 99+. Nghĩa của chấm và số phải nằm trong accessibleLabel, ghi đúng số đang thấy (99+ thì ghi 99+)."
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
                <div className="flex flex-wrap items-end gap-2xl">
                  {SIZES.map((s) => (
                    <IconButton
                      key={s}
                      size={s}
                      hierarchy="secondary"
                      icon={<BellIcon />}
                      accessibleLabel="Notifications, 99+ unread"
                      count={120}
                    />
                  ))}
                </div>
              </div>
            </Section>

            <Section level={3}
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

        </>
      }
      api={[{ name: "IconButton", rows: PROPS }]}
      figmaDiff={
        <>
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
                  Số từ hai chữ số giãn sang phải, ra ngoài mép nút, ở mọi kiểu. Figma
                  giãn sang trái ở các kiểu có viền, bóng vì khung phải cắt nội dung mới
                  vẽ đúng bóng.
                </li>
                <li>
                  Tooltip gắn sẵn, hiện accessibleLabel; tắt bằng <code className="font-mono">tooltip={"{false}"}</code> khi đã bọc Tooltip riêng.
                </li>
        </>
      }
    />
  )
}
