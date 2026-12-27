import ArchiveIcon from "@healing-icons/react/outline/archive"
import BulletListIcon from "@healing-icons/react/outline/bullet-list"
import CodeIcon from "@healing-icons/react/outline/code"
import DownloadIcon from "@healing-icons/react/outline/download"
import LinkIcon from "@healing-icons/react/outline/link"
import OrderedListIcon from "@healing-icons/react/outline/ordered-list"
import QuoteIcon from "@healing-icons/react/outline/quote"
import RedoIcon from "@healing-icons/react/outline/redo"
import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"
import TextAlignRightIcon from "@healing-icons/react/outline/text-align-right"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import TextUnderlineIcon from "@healing-icons/react/outline/text-underline"
import TrashIcon from "@healing-icons/react/outline/trash"
import UndoIcon from "@healing-icons/react/outline/undo"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { TOOLBAR_SHADCN_MAP } from "@/lib/shadcn-map"
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/registry/healing/ui/toolbar"

export const metadata = docMetadata("/docs/components/toolbar")

const ROOT_PROPS = [
  ["variant", "plain (không khung, thanh trên ô soạn) · floating (thẻ nổi bo 12, viền, bóng lg, đệm 6)", "plain"],
  ["orientation", "horizontal · vertical: hướng phím mũi tên", "horizontal"],
  ["loopFocus", "đi hết thì quay vòng", "true"],
  ["aria-label", "tên thanh (bắt buộc), ví dụ Định dạng", ""],
] as const

const BUTTON_PROPS = [
  ["icon", "nút chỉ có icon: vuông 32, icon 20", ""],
  ["accessibleLabel", "tên đọc của nút chỉ có icon; cũng là chữ tooltip", ""],
  ["tooltip", "true · chuỗi · false", "true"],
  ["pressed, defaultPressed, onPressedChange", "đặt một trong hai thì là nút bật tắt (aria-pressed), ví dụ In đậm", ""],
  ["children", "nút có chữ (cao 32)", ""],
  ["disabled", "khoá; vẫn nhận focus bằng phím mũi tên (focusableWhenDisabled)", "false"],
] as const

const BULK = [
  ["Tải xuống", <DownloadIcon key="i" />],
  ["Lưu trữ", <ArchiveIcon key="i" />],
  ["Xoá", <TrashIcon key="i" />],
] as const

const CODE = `import LinkIcon from "@healing-icons/react/outline/link"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/components/ui/toolbar"

<Toolbar aria-label="Định dạng">
  <ToolbarButton
    icon={<TextBoldIcon />}
    accessibleLabel="In đậm"
    defaultPressed={false}
  />
  <ToolbarButton
    icon={<TextItalicIcon />}
    accessibleLabel="In nghiêng"
    defaultPressed={false}
  />
  <ToolbarSeparator />
  <ToolbarButton icon={<LinkIcon />} accessibleLabel="Chèn liên kết" />
</Toolbar>`

const COMPOSITION = `Toolbar (variant, orientation)   ← role="toolbar", một điểm Tab
├── ToolbarGroup                  ← nhóm nút liền nhau
│   └── ToolbarButton (icon, pressed)
├── ToolbarSeparator              ← đường chia nhóm
└── ToolbarLink`

const COMPARE: readonly ComparisonItem[] = [
  ["toolbar", "nhiều nút thao tác liền nhau, đi bằng phím mũi tên (định dạng chữ, thao tác hàng loạt)."],
  ["toggle-group", "chọn một hoặc nhiều giá trị trong nhóm (căn lề); đặt được trong Toolbar."],
  ["button-group", "các nút dính viền thành một khối, mỗi nút một điểm Tab."],
  ["menubar", "thanh menu kiểu ứng dụng desktop (Tệp, Sửa), mỗi mục mở menu."],
]

export default function ToolbarPage() {
  return (
    <ComponentDoc
      slug="toolbar"
      status="Stable"
      figmaNodeId="9291-557668"
      description={
        <p>
          Thanh nhiều nút thao tác liền nhau: định dạng chữ, thao tác trên vùng chọn, thao tác hàng loạt. Cả thanh là một điểm
          Tab; phím mũi tên đi giữa các nút. Nút chỉ có icon tự có tooltip; nút bật tắt có aria-pressed.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;toolbar&quot; cần aria-label. Tab vào một lần, ← → (dọc: ↑ ↓) đi giữa nút, đi hết thì quay vòng (loopFocus); Tab ra khỏi thanh.</li>
          <li>Nút chỉ có icon có aria-label (accessibleLabel) và tooltip khi rê chuột, focus.</li>
          <li>Nút bật tắt có aria-pressed; tên nút giữ nguyên khi bật, tắt.</li>
          <li>Nút khoá vẫn nhận focus trong thanh để người dùng biết có thao tác đó.</li>
        </>
      }
      comparison={<ComparisonList current="toolbar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="plain" title="Thanh định dạng" note="Figma Rich text editor toolbar: nút 32 bo radius-sm, icon 20 fg-quaternary, khe 2, đường chia 1 × 20. Nút bật (In đậm) nền bg-active, icon fg-secondary.">
            <Toolbar aria-label="Định dạng">
              <ToolbarGroup aria-label="Kiểu chữ">
                <ToolbarButton icon={<TextBoldIcon />} accessibleLabel="In đậm" defaultPressed />
                <ToolbarButton icon={<TextItalicIcon />} accessibleLabel="In nghiêng" defaultPressed={false} />
                <ToolbarButton icon={<TextUnderlineIcon />} accessibleLabel="Gạch chân" defaultPressed={false} />
              </ToolbarGroup>
              <ToolbarSeparator />
              <ToolbarGroup aria-label="Căn lề">
                <ToolbarButton icon={<TextAlignLeftIcon />} accessibleLabel="Căn trái" />
                <ToolbarButton icon={<TextAlignCenterIcon />} accessibleLabel="Căn giữa" />
                <ToolbarButton icon={<TextAlignRightIcon />} accessibleLabel="Căn phải" />
              </ToolbarGroup>
              <ToolbarSeparator />
              <ToolbarButton icon={<BulletListIcon className="rtl:-scale-x-100" />} accessibleLabel="Danh sách dấu chấm" />
              <ToolbarButton icon={<OrderedListIcon />} accessibleLabel="Danh sách số" />
              <ToolbarButton icon={<QuoteIcon />} accessibleLabel="Trích dẫn" />
              <ToolbarButton icon={<CodeIcon />} accessibleLabel="Mã" />
              <ToolbarButton icon={<LinkIcon />} accessibleLabel="Chèn liên kết" />
              <ToolbarSeparator />
              <ToolbarButton icon={<UndoIcon className="rtl:-scale-x-100" />} accessibleLabel="Hoàn tác" />
              <ToolbarButton icon={<RedoIcon className="rtl:-scale-x-100" />} accessibleLabel="Làm lại" disabled />
            </Toolbar>
          </Section>

          <Section level={3} id="floating" title="Floating" note="Figma Rich text editor floating toolbar: thẻ bo radius-xl, bg-primary, viền border-secondary, shadow-lg, đệm 6. Hiện khi bôi chọn chữ (đặt trong Popover hoặc tự định vị).">
            <Toolbar variant="floating" aria-label="Định dạng vùng chọn">
              <ToolbarButton icon={<TextBoldIcon />} accessibleLabel="In đậm (nổi)" defaultPressed={false} />
              <ToolbarButton icon={<TextItalicIcon />} accessibleLabel="In nghiêng (nổi)" defaultPressed={false} />
              <ToolbarButton icon={<TextUnderlineIcon />} accessibleLabel="Gạch chân (nổi)" defaultPressed={false} />
              <ToolbarSeparator />
              <ToolbarButton icon={<LinkIcon />} accessibleLabel="Chèn liên kết (nổi)" />
            </Toolbar>
          </Section>

          <Section level={3} id="bulk" title="Thao tác hàng loạt" note="Bulk action bar (Figma 13834:2304) là Blocks dựng từ Toolbar floating: số mục đã chọn (aria-live), các nút có icon trước chữ (dưới 768 px chỉ còn icon). Tên đọc của nút nói rõ số lượng: Xoá 3 mục.">
            <Toolbar variant="floating" aria-label="Thao tác với 3 mục đã chọn">
              <span aria-live="polite" className="px-md text-sm font-semibold text-secondary">
                Đã chọn 3
              </span>
              <ToolbarSeparator />
              {BULK.map(([label, icon]) => (
                <ToolbarButton
                  key={label}
                  icon={icon}
                  tooltip={false}
                  aria-label={`${label} 3 mục`}
                  className="max-tablet:w-(--control-height-xs) max-tablet:px-0 max-tablet:[&>span:last-child]:hidden"
                >
                  {label}
                </ToolbarButton>
              ))}
            </Toolbar>
          </Section>

          <Section level={3} id="vertical" title="Dọc" note="orientation=&quot;vertical&quot;: phím ↑ ↓; đường chia nằm ngang.">
            <Toolbar orientation="vertical" variant="floating" aria-label="Công cụ vẽ">
              <ToolbarButton icon={<TextBoldIcon />} accessibleLabel="In đậm (dọc)" defaultPressed={false} />
              <ToolbarButton icon={<TextItalicIcon />} accessibleLabel="In nghiêng (dọc)" defaultPressed={false} />
              <ToolbarSeparator />
              <ToolbarButton icon={<UndoIcon className="rtl:-scale-x-100" />} accessibleLabel="Hoàn tác (dọc)" />
            </Toolbar>
          </Section>
        </>
      }
      api={[
        { name: "Toolbar", rows: ROOT_PROPS },
        { name: "ToolbarButton", rows: BUTTON_PROPS },
      ]}
      shadcnMap={TOOLBAR_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Toolbar. Healing dựng trên Base UI Toolbar (APG Toolbar).</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma không có set Toolbar riêng: khung lấy từ Rich text editor toolbar (plain) và floating toolbar (floating).</li>
          <li>Rich text editor toolbar type advanced (dropdown kiểu chữ) có sẵn trong Rich text editor; tự ghép thì đặt Select trong Toolbar.</li>
          <li>Bulk action bar là Blocks dựng từ Toolbar floating (Figma dùng Button secondary trong thanh; code dùng ToolbarButton tertiary để đi bằng phím mũi tên).</li>
        </>
      }
    />
  )
}
