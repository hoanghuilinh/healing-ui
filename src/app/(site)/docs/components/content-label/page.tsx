import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { RemovableDemo, SettingsDemo, VariantsDemo } from "@/components/ContentLabelDemos"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CONTENT_LABEL_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/content-label")

const PROPS = [
  ["size", "sm (Text sm, leading 40) · md (Text md, leading 48)", "sm"],
  ["container", "none · card (nền, viền border-secondary, bo 12, đệm 16)", "none"],
  ["leading", "Featured icon (md cho sm, lg cho md), Avatar hoặc logo; trang trí", ""],
  ["title", "tiêu đề, Semibold text-primary, cắt một dòng (bắt buộc)", ""],
  ["subtext", "chữ phụ cạnh tiêu đề, text-tertiary", ""],
  ["badge", "Badge size sm cạnh tiêu đề", ""],
  ["description", "mô tả dưới tiêu đề, text-tertiary", ""],
  ["trailing", "Switch, Button, Link; Switch cần aria-label trùng title", ""],
  ["onRemove", "chỉ card: hiện nút gỡ Close button 3xs", ""],
  ["removeLabel", "tên nút gỡ", '"Remove " + title'],
] as const

const CODE = `import BellIcon from "@healing-icons/react/outline/bell"
import { ContentLabel } from "@/components/ui/content-label"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Switch } from "@/components/ui/switch"

<ContentLabel
  leading={
    <FeaturedIcon color="gray">
      <BellIcon />
    </FeaturedIcon>
  }
  title="Thông báo"
  description="Nhận email khi có bình luận mới."
  trailing={<Switch aria-label="Thông báo" />}
/>`

const COMPOSITION = `ContentLabel (size, container)
├── leading (Featured icon, Avatar)
├── tiêu đề · subtext · badge
├── description
├── trailing (Switch, Button)
└── nút gỡ (card, onRemove)`

const COMPARE: readonly ComparisonItem[] = [
  ["content-label", "khối nội dung tĩnh: icon, tiêu đề, mô tả, có thể kèm một điều khiển ở đuôi."],
  ["list", "danh sách mục bấm được hoặc chọn được, có điều hướng giữa các mục."],
  ["card", "khung nội dung lớn hơn có header, phần thân, footer."],
]

export default function ContentLabelPage() {
  return (
    <ComponentDoc
      slug="content-label"
      status="Stable"
      figmaNodeId="17187-320"
      description={
        <p>
          Khối nội dung gồm icon dẫn, tiêu đề, mô tả và một điều khiển ở đuôi: dòng cài đặt, thẻ tích hợp, đầu mục trong panel.
          Bản thân khối không bấm được.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khối không có vai trò riêng, đọc theo thứ tự: tiêu đề, chữ phụ, badge, mô tả, rồi điều khiển ở đuôi.</li>
          <li>Leading là trang trí (Featured icon tự ẩn với trình đọc).</li>
          <li>Switch ở đuôi đặt aria-label trùng tiêu đề để người dùng trình đọc biết công tắc bật gì.</li>
          <li>Nút gỡ của card có tên &quot;Remove&quot; kèm tiêu đề (đổi bằng removeLabel).</li>
        </>
      }
      comparison={<ComparisonList current="content-label" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="settings" title="Danh sách cài đặt" note="Trailing là Switch; badge sm cạnh tiêu đề.">
            <SettingsDemo />
          </Section>

          <Section level={3} id="removable" title="Thẻ có nút gỡ" note="container card và onRemove.">
            <RemovableDemo />
          </Section>

          <Section level={3} id="size-container" title="Size và container" note="sm cao 40 (card 72), md cao 48 (card 80).">
            <VariantsDemo />
          </Section>
        </>
      }
      api={[{ name: "ContentLabel", rows: PROPS }]}
      shadcnMap={CONTENT_LABEL_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn Item (ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions) gần nhất; Healing dùng Item cho List (bấm được). Content label là khối tĩnh, props thay cho phần con vì bố cục cố định theo Figma.</li>
        </>
      }
      figmaDiff={
        <>
          <li>showLeading, showSubtext, showDescription, showBadge, showTrailing là có hay không có prop tương ứng.</li>
          <li>showClose (card) là có onRemove: nút gỡ không có hành động thì không hiện.</li>
        </>
      }
    />
  )
}
