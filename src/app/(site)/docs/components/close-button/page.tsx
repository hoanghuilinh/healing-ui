import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CloseButton } from "@/registry/healing/ui/close-button"

export const metadata = docMetadata("/docs/components/close-button")

const SIZES = ["5xs", "4xs", "3xs", "2xs", "xs", "sm", "md", "lg", "xl"] as const

const PROPS = [
  ["size", "5xs · 4xs · 3xs · 2xs · xs · sm · md · lg · xl: 16, 20, 24, 28, 32, 36, 40, 44, 48 px; icon 12, 16, 20, 24", "md"],
  ["variant", "base (nền sáng) · dark-background (nền đậm) · overlay (trên ảnh) · overlay-light (trên ảnh sáng)", "base"],
  ["action, target", "close (đọc \"Close\") · remove kèm tên mục ở target (đọc \"Remove Design\"): gỡ một mục khỏi danh sách; chữ đổi theo LabelsProvider", "close"],
  ["accessibleLabel", "ghi thẳng tên đọc (aria-label), thắng action và target", "\"Close\""],
  ["disabled", "boolean: khoá, mờ 50%", "false"],
  ["render", "đổi thẻ gốc; dùng ngược lại: <DialogClose render={<CloseButton />} />", "button"],
] as const

const CODE = `import { CloseButton } from "@/components/ui/close-button"

<CloseButton size="sm" onClick={() => console.log("Đã đóng")} />
<CloseButton variant="overlay" accessibleLabel="Đóng ảnh" />`

const COMPOSITION = `CloseButton (size, variant)
└── icon x (cố định)`

const COMPARE: readonly ComparisonItem[] = [
  ["close-button", "nút X đóng Dialog, Drawer, Toast, Alert, Popover; icon cố định, tên mặc định \"Close\"."],
  ["icon-button", "nút chỉ có icon cho mọi hành động khác (xoá, thêm, sửa), có tooltip, dot, count."],
  ["button", "hành động có chữ (Huỷ, Đóng) ở chân hộp thoại."],
]

export default function CloseButtonPage() {
  return (
    <ComponentDoc
      slug="close-button"
      status="Stable"
      figmaNodeId="2763-420129"
      description={
        <p>
          Nút X để đóng một lớp nổi hay một thông báo: Dialog, Drawer, Toast, Alert, Popover. Chín cỡ từ 16 đến 48 px (cùng chiều
          cao với Button, Icon button ở cỡ chung) và bốn kiểu theo nền phía sau: nền sáng, nền đậm, trên ảnh, trên ảnh sáng.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thẻ button có aria-label, mặc định &quot;Close&quot;. Đóng một thứ cụ thể thì ghi rõ bằng accessibleLabel: &quot;Close alert&quot;. Gỡ một mục thì dùng action=&quot;remove&quot; kèm target: &quot;Remove Design&quot;.</li>
          <li>Bàn phím: Tab tới, Enter hoặc Space bấm. Viền focus chỉ hiện khi dùng phím; nền đậm và trên ảnh dùng viền focus sáng.</li>
          <li>5xs (16) và 4xs (20) nhỏ hơn vùng bấm 24 px: chỉ dùng khi cách phần tử bấm khác từ 8 px (16) hoặc 4 px (20); trên mobile dùng từ 3xs.</li>
          <li>Trong Dialog, Popover: Esc cũng đóng, nút X không phải cách duy nhất.</li>
        </>
      }
      comparison={<ComparisonList current="close-button" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="Cạnh 16 đến 48 px; icon 12 (5xs, 4xs), 16 (3xs đến xs), 20 (sm đến lg), 24 (xl). Popover dùng 3xs.">
            <div className="flex flex-wrap items-center gap-md">
              {SIZES.map((size) => (
                <CloseButton key={size} size={size} accessibleLabel={`Close (${size})`} />
              ))}
            </div>
          </Section>

          <Section level={3} id="variant" title="Variant" note="base: icon fg-quaternary, hover nền bg-primary_hover. dark-background: icon trắng mờ 70%, hover nền trắng 20% có viền. overlay, overlay-light: nền mờ có blur như Button overlay.">
            <div className="flex flex-wrap items-center gap-xl">
              <div className="rounded-lg bg-primary p-lg">
                <CloseButton accessibleLabel="Close (base)" />
              </div>
              <div className="rounded-lg bg-brand-solid p-lg">
                <CloseButton variant="dark-background" accessibleLabel="Close (dark-background)" />
              </div>
              <div className="rounded-lg bg-[url(/examples/avatar-1.svg)] bg-cover p-lg">
                <CloseButton variant="overlay" accessibleLabel="Close (overlay)" />
              </div>
              <div className="rounded-lg bg-[url(/examples/avatar-3.svg)] bg-cover p-lg">
                <CloseButton variant="overlay-light" accessibleLabel="Close (overlay-light)" />
              </div>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Khoá" note="Mờ 50% ở mọi variant.">
            <div className="flex flex-wrap items-center gap-md">
              <CloseButton disabled accessibleLabel="Close (khoá)" />
              <div className="rounded-lg bg-brand-solid p-lg">
                <CloseButton disabled variant="dark-background" accessibleLabel="Close (khoá, nền đậm)" />
              </div>
            </div>
          </Section>
        </>
      }
      api={[{ name: "CloseButton", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn không có component riêng: Dialog, Sheet tự đặt nút X (Button variant ghost size icon-sm, chữ ẩn &quot;Close&quot;). Healing tách CloseButton để mọi lớp nổi dùng chung cỡ, kiểu theo Figma.</li>
        </>
      }
      figmaDiff={
        <>
          <li>style thành prop variant (style trùng prop style của React).</li>
          <li>state hover, focused, disabled theo tương tác và prop disabled; focus chỉ hiện khi dùng phím.</li>
          <li>Không gộp vào Icon button: thang size dài hơn (5xs đến xl) và icon xl 24 khác Icon button (20).</li>
        </>
      }
    />
  )
}
