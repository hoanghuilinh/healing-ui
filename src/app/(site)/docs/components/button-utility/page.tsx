import BulletListIcon from "@healing-icons/react/outline/bullet-list"
import CopyIcon from "@healing-icons/react/outline/copy"
import DotsIcon from "@healing-icons/react/outline/dots"
import DownloadIcon from "@healing-icons/react/outline/download"
import MinusIcon from "@healing-icons/react/outline/minus"
import PencilIcon from "@healing-icons/react/outline/pencil"
import PlusIcon from "@healing-icons/react/outline/plus"
import ShareRightIcon from "@healing-icons/react/outline/share-right"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TrashIcon from "@healing-icons/react/outline/trash"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BUTTON_UTILITY_SHADCN_MAP } from "@/lib/shadcn-map"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"

export const metadata = docMetadata("/docs/components/button-utility")

const SIZES = ["4xs", "3xs", "2xs", "xs"] as const
const HIERARCHIES = ["secondary", "tertiary", "elevated"] as const

const PROPS = [
  ["icon", "icon từ @healing-icons/react (bắt buộc); 16 px, xs 20 px", ""],
  ["accessibleLabel", "tên đọc (aria-label), cũng là chữ tooltip (bắt buộc)", ""],
  ["size", "4xs · 3xs · 2xs · xs: 20, 24, 28, 32 px", "2xs"],
  ["hierarchy", "secondary (nền, viền, bóng) · tertiary (phẳng) · elevated (nổi)", "secondary"],
  ["tooltip", "true: hiện accessibleLabel · chuỗi: hiện chữ đó · false: tắt", "true"],
  ["loading", "boolean: spinner thay icon, chặn bấm", "false"],
  ["disabled", "boolean: khoá, mờ 50%", "false"],
] as const

const CODE = `import CopyIcon from "@healing-icons/react/outline/copy"
import TrashIcon from "@healing-icons/react/outline/trash"
import { ButtonUtility } from "@/components/ui/button-utility"

<ButtonUtility
  icon={<CopyIcon />}
  accessibleLabel="Sao chép"
  onClick={() => navigator.clipboard.writeText("healing-ui.vercel.app")}
/>
<ButtonUtility
  size="3xs"
  hierarchy="tertiary"
  icon={<TrashIcon />}
  accessibleLabel="Xoá dòng"
/>`

const COMPOSITION = `ButtonUtility (size, hierarchy)
├── icon
└── Tooltip (accessibleLabel)`

const COMPARE: readonly ComparisonItem[] = [
  ["button-utility", "nút icon nhỏ 20 đến 32 px trong thanh công cụ, hàng bảng, trình soạn thảo, trong ô nhập."],
  ["icon-button", "nút icon cỡ control 28 đến 48 px, đủ hierarchy (primary, danger), có chấm, số đếm."],
  ["close-button", "chỉ để đóng lớp nổi, thông báo; icon X cố định."],
  ["toggle", "nút giữ trạng thái bật tắt (in đậm, căn lề), aria-pressed."],
]

export default function ButtonUtilityPage() {
  return (
    <ComponentDoc
      slug="button-utility"
      status="Stable"
      figmaNodeId="8003-526508"
      description={
        <p>
          Nút chỉ có icon, cỡ nhỏ dưới thang control: thanh công cụ, hàng bảng, trình soạn thảo, nút sao chép trong khối mã.
          Bốn cỡ 20 đến 32 px, ba kiểu secondary, tertiary, elevated; luôn có tên đọc và tooltip.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thẻ button, aria-label là accessibleLabel: nói hành động (Sao chép, Sửa ghi chú), không tả hình.</li>
          <li>Tooltip hiện khi rê chuột và khi focus bằng phím, Esc đóng.</li>
          <li>4xs (20) nhỏ hơn vùng bấm 24 px: chỉ dùng khi tâm cách phần tử bấm khác từ 24 px; trên mobile dùng từ 3xs và cách nhau 8 px.</li>
          <li>Nhiều nút liền nhau: bọc role=&quot;group&quot; có aria-label. Muốn cả hàng là một điểm Tab, đi bằng phím mũi tên thì dùng Toolbar.</li>
        </>
      }
      comparison={<ComparisonList current="button-utility" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="size" title="Size" note="4xs 20 (đệm 2), 3xs 24 (đệm 4), 2xs 28 (thường dùng), xs 32 (icon 20). Bo 6 mọi cỡ.">
            <div className="flex flex-wrap items-center gap-xl">
              {SIZES.map((size) => (
                <ButtonUtility key={size} size={size} icon={<CopyIcon />} accessibleLabel={`Sao chép (${size})`} />
              ))}
            </div>
          </Section>

          <Section level={3} id="hierarchy" title="Hierarchy" note="secondary: nền, viền, bóng. tertiary: phẳng, hover mới có nền. elevated: nền trắng nổi bóng md, đặt trên canvas, bản đồ, vùng xem trước.">
            <div className="flex flex-wrap items-center gap-3xl">
              {HIERARCHIES.map((h) => (
                <div key={h} className={h === "elevated" ? "rounded-lg bg-secondary p-xl" : undefined}>
                  <ButtonUtility hierarchy={h} icon={<PencilIcon />} accessibleLabel={`Sửa (${h})`} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="toolbar" title="Thanh công cụ" note="tertiary trong một nhóm có tên; khe 2.">
            <div role="group" aria-label="Định dạng" className="inline-flex w-fit items-center gap-xxs rounded-lg p-xs inset-ring inset-ring-(--color-border-secondary)">
              <ButtonUtility hierarchy="tertiary" icon={<TextBoldIcon />} accessibleLabel="In đậm" />
              <ButtonUtility hierarchy="tertiary" icon={<BulletListIcon className="rtl:-scale-x-100" />} accessibleLabel="Danh sách" />
              <ButtonUtility hierarchy="tertiary" icon={<CopyIcon />} accessibleLabel="Sao chép" />
              <ButtonUtility hierarchy="tertiary" icon={<DownloadIcon />} accessibleLabel="Tải xuống" />
              <ButtonUtility hierarchy="tertiary" icon={<ShareRightIcon className="rtl:-scale-x-100" />} accessibleLabel="Chia sẻ" />
            </div>
          </Section>

          <Section level={3} id="row" title="Trong hàng bảng" note="3xs tertiary ở cuối hàng.">
            <div className="flex max-w-128 items-center justify-between rounded-lg px-xl py-md inset-ring inset-ring-(--color-border-secondary)">
              <span className="text-sm text-secondary">bao-cao-quy-4.pdf</span>
              <span className="flex items-center gap-xs">
                <ButtonUtility size="3xs" hierarchy="tertiary" icon={<PencilIcon />} accessibleLabel="Đổi tên bao-cao-quy-4.pdf" />
                <ButtonUtility size="3xs" hierarchy="tertiary" icon={<TrashIcon />} accessibleLabel="Xoá bao-cao-quy-4.pdf" />
                <ButtonUtility size="3xs" hierarchy="tertiary" icon={<DotsIcon />} accessibleLabel="Thêm thao tác" />
              </span>
            </div>
          </Section>

          <Section level={3} id="elevated" title="Trên canvas" note="elevated xếp dọc, ví dụ phóng to, thu nhỏ bản đồ.">
            <div className="flex h-40 max-w-128 items-start justify-end rounded-lg bg-secondary p-xl">
              <div className="flex flex-col gap-xs">
                <ButtonUtility size="xs" hierarchy="elevated" icon={<PlusIcon />} accessibleLabel="Phóng to" />
                <ButtonUtility size="xs" hierarchy="elevated" icon={<MinusIcon />} accessibleLabel="Thu nhỏ" />
              </div>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Khoá" note="Mờ 50%.">
            <div className="flex flex-wrap items-center gap-xl">
              {HIERARCHIES.map((h) => (
                <ButtonUtility key={h} hierarchy={h} disabled icon={<TrashIcon />} accessibleLabel={`Xoá (${h}, khoá)`} />
              ))}
            </div>
          </Section>
        </>
      }
      api={[{ name: "ButtonUtility", rows: PROPS }]}
      shadcnMap={BUTTON_UTILITY_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có: dùng Button size icon-xs, icon-sm với variant ghost, outline. Healing tách ButtonUtility vì Figma có set riêng với thang cỡ 20, 24 dưới control và luôn có tooltip.</li>
        </>
      }
      figmaDiff={
        <>
          <li>state hover, focused, disabled theo tương tác và prop disabled; Tooltip và con trỏ bàn tay trong Figma chỉ để mô phỏng.</li>
          <li>Thêm loading như Icon button (Figma không có).</li>
        </>
      }
    />
  )
}
