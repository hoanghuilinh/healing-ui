import BookmarkIcon from "@healing-icons/react/outline/bookmark"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import GridIcon from "@healing-icons/react/outline/grid"
import PinIcon from "@healing-icons/react/outline/pin"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import TextUnderlineIcon from "@healing-icons/react/outline/text-underline"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { TOGGLE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Toggle } from "@/registry/healing/ui/toggle"

export const metadata = docMetadata("/docs/components/toggle")

const SIZES = ["xs", "sm", "md", "lg"] as const

const PROPS = [
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44 px như Button", "xs"],
  ["children", "chữ trên nút; tên đọc của nút", "không có"],
  ["iconLeading, iconTrailing", "icon trước, sau chữ (Figma showIconLeading, showIconTrailing)", "không có"],
  ["icon", "chỉ có icon: nút vuông (Figma iconOnly). Không dùng cùng children", "không có"],
  ["accessibleLabel", "tên đọc khi chỉ có icon, thành aria-label (bắt buộc với icon)", "không có"],
  ["tooltip", "khi chỉ có icon: true hiện accessibleLabel; chuỗi hiện chữ đó; false tắt", "true"],
  ["pressed, defaultPressed", "boolean: đang bật (có kiểm soát hoặc không)", "false"],
  ["onPressedChange", "(pressed: boolean) => void", "không có"],
  ["disabled", "boolean: khoá, mờ 50%", "false"],
  ["value", "chuỗi định danh khi nằm trong Toggle group", "không có"],
] as const

const CODE = `import PinIcon from "@healing-icons/react/outline/pin"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import { Toggle } from "@/components/ui/toggle"

<Toggle icon={<TextBoldIcon />} accessibleLabel="In đậm" />
<Toggle iconLeading={<PinIcon />}>Ghim</Toggle>`

const COMPOSITION = `Toggle (size, pressed)
└── icon | iconLeading + chữ + iconTrailing`

const COMPARE: readonly ComparisonItem[] = [
  ["toggle", "một nút giữ trạng thái nhấn (aria-pressed): in đậm, ghim, hiện lưới."],
  ["switch", "bật, tắt một cài đặt có nhãn, thường trong trang cài đặt; trình đọc màn hình đọc on, off."],
  ["button", "làm một hành động rồi xong, không giữ trạng thái."],
]

export default function TogglePage() {
  return (
    <ComponentDoc
      slug="toggle"
      status="Stable"
      figmaNodeId="17010-8571"
      description={
        <p>
          Nút giữ trạng thái nhấn: bấm một lần là bật (nền xám đậm, chữ, icon đậm hơn), bấm lần nữa là tắt. Dùng trên thanh công
          cụ (in đậm, nghiêng), cho chế độ xem (hiện lưới) hoặc ghim một mục. Hình như Button tertiary, bốn cỡ xs đến lg. Nhiều
          nút liền nhau (căn trái, giữa, phải) thì dùng Toggle group.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Toggle: thẻ button với aria-pressed; trình đọc màn hình đọc &quot;In đậm, toggle button, pressed&quot;.</li>
          <li>Bàn phím: Tab tới, Space hoặc Enter bật, tắt. Viền focus chỉ hiện khi dùng phím.</li>
          <li>Tên nút giữ nguyên khi bật, tắt (đừng đổi &quot;Ghim&quot; thành &quot;Bỏ ghim&quot;): trạng thái đã do aria-pressed báo.</li>
          <li>Chỉ có icon thì bắt buộc accessibleLabel; tooltip hiện tên đó khi rê chuột hoặc focus.</li>
          <li>Trạng thái bật không chỉ dựa vào màu chữ: nền bg-active làm nút khác hẳn khi tắt.</li>
        </>
      }
      comparison={<ComparisonList current="toggle" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="states" title="Tắt, bật" note="Tắt: nền trong suốt, chữ text-tertiary, icon fg-quaternary. Bật: nền bg-active, chữ text-primary, icon fg-secondary.">
            <div className="flex flex-wrap items-center gap-md">
              <Toggle iconLeading={<PinIcon />}>Ghim</Toggle>
              <Toggle iconLeading={<PinIcon />} defaultPressed>
                Đã ghim
              </Toggle>
              <Toggle icon={<GridIcon />} accessibleLabel="Hiện lưới" />
              <Toggle icon={<BookmarkIcon />} accessibleLabel="Lưu" defaultPressed />
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="xs (mặc định, như Figma) · sm · md · lg: cao 32, 36, 40, 44 px; icon 16 px ở xs, 20 px từ sm.">
            <div className="flex flex-col gap-lg">
              {SIZES.map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-md">
                  <span className="w-8 text-sm text-tertiary">{size}</span>
                  <Toggle size={size} defaultPressed>
                    Label
                  </Toggle>
                  <Toggle size={size} iconLeading={<BookmarkIcon />}>
                    Lưu
                  </Toggle>
                  <Toggle size={size} icon={<TextBoldIcon />} accessibleLabel={`In đậm (${size})`} defaultPressed />
                  <Toggle size={size} icon={<TextItalicIcon />} accessibleLabel={`In nghiêng (${size})`} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="toolbar" title="Thanh định dạng" note="Mỗi nút bật, tắt độc lập. Tooltip chuỗi kèm phím tắt. Nhóm chọn một (căn lề) dùng Toggle group. Muốn cả hàng là một điểm Tab, đi bằng phím mũi tên thì dùng Toolbar.">
            <div role="group" aria-label="Định dạng chữ" className="flex items-center gap-xxs">
              <Toggle icon={<TextBoldIcon />} accessibleLabel="In đậm" tooltip="In đậm (Ctrl B)" defaultPressed />
              <Toggle icon={<TextItalicIcon />} accessibleLabel="In nghiêng" tooltip="In nghiêng (Ctrl I)" />
              <Toggle icon={<TextUnderlineIcon />} accessibleLabel="Gạch chân" tooltip="Gạch chân (Ctrl U)" />
            </div>
          </Section>

          <Section level={3} id="icons" title="Icon trước, sau chữ" note="iconLeading, iconTrailing (Figma showIconLeading, showIconTrailing).">
            <div className="flex flex-wrap items-center gap-md">
              <Toggle size="sm" iconLeading={<GridIcon />}>
                Lưới
              </Toggle>
              <Toggle size="sm" iconTrailing={<ChevronDownIcon />} defaultPressed>
                Bộ lọc
              </Toggle>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Khoá" note="Mờ 50% ở cả trạng thái tắt và bật.">
            <div className="flex flex-wrap items-center gap-md">
              <Toggle disabled>Tắt</Toggle>
              <Toggle disabled defaultPressed>
                Bật
              </Toggle>
              <Toggle disabled icon={<TextBoldIcon />} accessibleLabel="In đậm (khoá)" defaultPressed />
            </div>
          </Section>
        </>
      }
      api={[{ name: "Toggle", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>size xs · sm · md · lg như Button; shadcn có sm, default, lg.</li>
          <li>Không có variant outline: Figma chỉ có một kiểu (như Button tertiary). Cần viền thì dùng Toggle group.</li>
          <li>Chỉ có icon: prop icon + accessibleLabel (như Icon button), tự có tooltip; shadcn đặt icon làm children và aria-label.</li>
          <li>iconLeading, iconTrailing như Button.</li>
        </>
      }
      shadcnMap={TOGGLE_SHADCN_MAP}
      figmaDiff={
        <>
          <li>iconOnly là có prop icon (không cần cờ riêng); accessibleLabel thành aria-label.</li>
          <li>state hover, focused, disabled theo tương tác và prop disabled; focus chỉ hiện khi dùng phím.</li>
          <li>Tooltip khi chỉ có icon là thêm của code (như Icon button).</li>
        </>
      }
    />
  )
}
