import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  MarkerLinkDemo,
  MarkerStatusDemo,
  MarkerVariantsDemo,
} from "@/components/MarkerDemos"
import { docMetadata } from "@/lib/page-metadata"
import { MARKER_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/marker")

const ROOT = [
  [
    "variant",
    "default (dòng) · border (kẻ dưới) · separator (nhãn giữa hai đường)",
    "default",
  ],
  ["render", "đổi thẻ gốc: <a href /> hoặc <button /> khi bấm được", "<div>"],
  ["role", "status cho trạng thái đang chạy (đọc khi hiện)", ""],
] as const
const ICON = [
  ["children", "icon 16, trang trí (aria-hidden), màu fg-quaternary", ""],
] as const
const CONTENT = [
  ["children", "chữ của marker; separator thì ôm chữ, canh giữa", ""],
] as const

const CODE = `import CheckIcon from "@healing-icons/react/outline/check"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

<Marker>
  <MarkerIcon>
    <CheckIcon />
  </MarkerIcon>
  <MarkerContent>Explored 4 files</MarkerContent>
</Marker>`

const COMPOSITION = `Marker (variant)
├── MarkerIcon
└── MarkerContent`

const COMPARE: readonly ComparisonItem[] = [
  ["marker", "dòng trạng thái, ghi chú hệ thống, mốc ngày giữa các tin nhắn."],
  [
    "message",
    "tin nhắn của người hoặc trợ lý, có bong bóng, avatar, hành động.",
  ],
  [
    "separator",
    "đường ngăn trong bố cục trang; Marker separator là mốc trong hội thoại.",
  ],
]

export default function MarkerPage() {
  return (
    <ComponentDoc
      slug="marker"
      status="Stable"
      description={
        <p>
          Dòng đánh dấu giữa hội thoại: trạng thái (Explored 4 files), ghi chú
          hệ thống, dòng có kẻ dưới, hoặc nhãn ngăn như ngày. Dùng cùng Message.
          Không có hình Figma: màu, cỡ theo token (chữ sm text-tertiary, icon
          16).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Mặc định không có vai trò: chọn theo mục đích. Trạng thái đang chạy
            (Thinking, Compacting) đặt role=&quot;status&quot; để trình đọc màn
            hình đọc khi hiện.
          </li>
          <li>
            separator có chữ không cần role: hai đường là pseudo-element trang
            trí, chữ đọc như nội dung thường.
          </li>
          <li>
            MarkerIcon là aria-hidden; marker chỉ có icon phải có aria-label.
            Bấm được thì dùng render với thẻ a hoặc button thật để nhận focus.
          </li>
        </>
      }
      comparison={<ComparisonList current="marker" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="variants"
            title="Biến thể"
            note="default, border (kẻ dưới border-secondary), separator (nhãn giữa hai đường)."
          >
            <MarkerVariantsDemo />
          </Section>
          <Section
            level={3}
            id="status"
            title="Trạng thái đang chạy"
            note='role="status" và Spinner inline trong MarkerIcon.'
          >
            <MarkerStatusDemo />
          </Section>
          <Section
            level={3}
            id="link-button"
            title="Link và nút"
            note="render={<a />} hoặc render={<button />}: gạch chân, đậm màu khi rê, vòng focus."
          >
            <MarkerLinkDemo />
          </Section>
        </>
      }
      api={[
        { name: "Marker", rows: ROOT },
        { name: "MarkerIcon", rows: ICON },
        { name: "MarkerContent", rows: CONTENT },
      ]}
      shadcnMap={MARKER_SHADCN_MAP}
      shadcnDiff={
        <li>
          Giống API shadcn (variant, render, ba phần). Màu theo token Healing;
          kẻ dưới của border vẽ bằng inset shadow; link, nút có vòng focus của
          Healing.
        </li>
      }
    />
  )
}
