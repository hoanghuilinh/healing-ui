import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { DisabledDemo, PlacementDemo, VariantsDemo } from "@/components/FabDemos"
import { docMetadata } from "@/lib/page-metadata"
import { FAB_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/fab")

const PROPS = [
  ["icon", "icon (bắt buộc), tự gắn aria-hidden", ""],
  ["children", "chữ bên phải icon: có chữ là FAB mở rộng (extended)", ""],
  ["size", "sm 40 · md 56 · lg 96", "sm"],
  ["kind", "brand (nền brand đậm) · secondary (nền brand nhạt)", "brand"],
  ["aria-label", "bắt buộc khi không có chữ", ""],
  ["disabled, onClick…", "như Button", ""],
] as const

const CODE = `import PencilIcon from "@healing-icons/react/outline/pencil"
import { Fab } from "@/components/ui/fab"

<Fab className="fixed end-4xl bottom-4xl print:hidden" icon={<PencilIcon />}>
  Soạn thư
</Fab>`

const COMPOSITION = `Fab (button: size, kind)
├── icon (aria-hidden)
└── chữ (tuỳ chọn, extended)`

const COMPARE: readonly ComparisonItem[] = [
  ["fab", "một hành động chính của cả màn hình, nổi trên nội dung (thường góc dưới phải, nhất là trên mobile)."],
  ["button", "hành động trong luồng nội dung, form, dialog."],
  ["icon-button", "hành động phụ chỉ có icon, nằm trong thanh công cụ hay dòng bảng."],
]

export default function FabPage() {
  return (
    <ComponentDoc
      slug="fab"
      status="Stable"
      figmaNodeId="16516-718"
      description={<p>Floating action button: nút nổi cho hành động chính của màn hình. Icon, có thể kèm chữ (extended); ba cỡ, hai kiểu, bóng lg.</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>FAB là button thường (Base UI Button): Enter, Space kích hoạt; focus hiện vòng focus-ring.</li>
          <li>Không có chữ thì phải có aria-label; icon luôn aria-hidden.</li>
          <li>Mỗi màn hình chỉ nên một FAB. Đặt FAB cuối trong thứ tự DOM của vùng nội dung để Tab tới sau nội dung, hoặc đầu nếu là hành động chính duy nhất.</li>
          <li>Nút nổi che nội dung: chừa khoảng trống cuối danh sách (padding-bottom) để mục cuối không bị che. Khi in, trình duyệt vẽ lại phần tử fixed ở mỗi tờ giấy: thêm print:hidden.</li>
        </>
      }
      comparison={<ComparisonList current="fab" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="variants" title="Size và kind" note="sm 40 bo 12, md 56 bo 16, lg 96 bo 28 (icon 36, chữ Display xs). Có chữ: đệm ngang 16, 20, 32.">
            <VariantsDemo />
          </Section>
          <Section level={3} id="disabled" title="Disabled" note="Mờ 50%.">
            <DisabledDemo />
          </Section>
          <Section level={3} id="placement" title="Vị trí" note="FAB không tự đặt vị trí: dùng className (fixed hoặc absolute, góc dưới phải).">
            <PlacementDemo />
          </Section>
        </>
      }
      api={[{ name: "Fab", rows: PROPS }]}
      shadcnMap={FAB_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có FAB (thường dùng Button với class fixed, rounded-full). Tên theo Material (FAB), Figma FAB.</li>}
      figmaDiff={
        <>
          <li>Figma extended là boolean; code tự bật khi có children.</li>
          <li>Figma label, accessibleLabel: children và aria-label. state là CSS (hover, focus-visible, disabled).</li>
          <li>Là component riêng, không phải hierarchy của Icon button: cỡ, bo góc, bóng và chữ extended đều khác, gộp sẽ làm API Button rối.</li>
        </>
      }
    />
  )
}
