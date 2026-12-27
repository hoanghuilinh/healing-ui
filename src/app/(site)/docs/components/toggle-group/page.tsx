import GridIcon from "@healing-icons/react/outline/grid"
import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"
import TextAlignRightIcon from "@healing-icons/react/outline/text-align-right"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"
import TextItalicIcon from "@healing-icons/react/outline/text-italic"
import TextUnderlineIcon from "@healing-icons/react/outline/text-underline"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { TOGGLE_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { ToggleGroup, ToggleGroupItem } from "@/registry/healing/ui/toggle-group"

export const metadata = docMetadata("/docs/components/toggle-group")

const SIZES = ["xs", "sm", "md", "lg"] as const

const GROUP_PROPS = [
  ["size", "xs · sm · md · lg cho mọi nút trong nhóm (cao 32 đến 44 px)", "xs"],
  ["multiple", "false: chỉ một nút bật (Figma type single); true: bật nhiều nút (type multiple)", "false"],
  ["value, defaultValue", "mảng value của các nút đang bật", "[]"],
  ["onValueChange", "(value: string[]) => void", "không có"],
  ["orientation", "horizontal · vertical: hướng xếp và phím mũi tên", "horizontal"],
  ["loopFocus", "boolean: mũi tên ở nút cuối quay về nút đầu", "true"],
  ["disabled", "boolean: khoá cả nhóm", "false"],
  ["name, required", "trong form: gửi các giá trị đang bật, cách nhau dấu phẩy; cần bật ít nhất một nút", "không có"],
  ["aria-label", "tên nhóm, ví dụ \"Căn lề\"; cần có khi không nằm trong Field", "không có"],
] as const

const ITEM_PROPS = [
  ["value", "chuỗi định danh trong nhóm (bắt buộc)", "không có"],
  ["icon, accessibleLabel, tooltip", "như Toggle: nút vuông chỉ có icon, tên đọc, tooltip", "không có"],
  ["children, iconLeading, iconTrailing", "như Toggle: nút có chữ", "không có"],
  ["size", "ghi đè size của nhóm (nên để nhóm quyết)", "theo nhóm"],
  ["disabled", "boolean: khoá một nút", "false"],
] as const

const CODE = `import TextAlignCenterIcon from "@healing-icons/react/outline/text-align-center"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"
import TextAlignRightIcon from "@healing-icons/react/outline/text-align-right"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup aria-label="Căn lề" defaultValue={["left"]}>
  <ToggleGroupItem
    value="left"
    icon={<TextAlignLeftIcon />}
    accessibleLabel="Căn trái"
  />
  <ToggleGroupItem
    value="center"
    icon={<TextAlignCenterIcon />}
    accessibleLabel="Căn giữa"
  />
  <ToggleGroupItem
    value="right"
    icon={<TextAlignRightIcon />}
    accessibleLabel="Căn phải"
  />
</ToggleGroup>`

const COMPOSITION = `ToggleGroup (size, multiple, value)
└── ToggleGroupItem (value) × n   (là Toggle)`

const COMPARE: readonly ComparisonItem[] = [
  ["toggle-group", "nhiều nút bật tắt liền nhau trên thanh công cụ (căn lề, B I U); aria-pressed."],
  ["toggle", "một nút bật tắt đứng riêng."],
  ["radio-group", "chọn một trong form, có nhãn chữ cho từng lựa chọn."],
  ["icon-button-group", "nhóm hành động làm một lần (sao chép, xoá), không giữ trạng thái."],
]

export default function ToggleGroupPage() {
  return (
    <ComponentDoc
      slug="toggle-group"
      status="Stable"
      figmaNodeId="17010-8835"
      description={
        <p>
          Nhóm Toggle đặt sát nhau (khe 4 px) cho các tuỳ chọn liên quan trên thanh công cụ. Mặc định chỉ một nút bật (căn trái,
          giữa, phải); multiple cho bật nhiều nút cùng lúc (in đậm, nghiêng, gạch chân). Size đặt ở nhóm, mọi nút theo cùng cỡ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI ToggleGroup: role=&quot;group&quot;, mỗi nút là button với aria-pressed (cả single lẫn multiple). Tên nhóm từ nhãn của Field hoặc aria-label.</li>
          <li>Bàn phím: Tab vào nhóm một lần (nút đang bật hoặc nút đầu), mũi tên trái phải (vertical: lên xuống) di chuyển, Space hoặc Enter bật, tắt.</li>
          <li>Single: bấm nút đang bật thì tắt luôn (nhóm có thể không còn nút nào bật). Cần luôn có một lựa chọn thì dùng Segmented control hoặc Radio group.</li>
          <li>Khoá cả nhóm hay một nút trong lúc lưu: nút vừa bấm vẫn giữ focus, lưu xong bấm tiếp được. Nút khoá khác thì mũi tên bỏ qua.</li>
          <li>Nút chỉ có icon cần accessibleLabel; tooltip hiện tên đó.</li>
        </>
      }
      comparison={<ComparisonList current="toggle-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="single" title="Chọn một" note="Mặc định (Figma type single): bật nút này thì nút kia tắt.">
            <ToggleGroup aria-label="Căn lề" defaultValue={["left"]}>
              <ToggleGroupItem value="left" icon={<TextAlignLeftIcon />} accessibleLabel="Căn trái" />
              <ToggleGroupItem value="center" icon={<TextAlignCenterIcon />} accessibleLabel="Căn giữa" />
              <ToggleGroupItem value="right" icon={<TextAlignRightIcon />} accessibleLabel="Căn phải" />
            </ToggleGroup>
          </Section>

          <Section level={3} id="multiple" title="Chọn nhiều" note="multiple (Figma type multiple): mỗi nút bật, tắt độc lập.">
            <ToggleGroup aria-label="Định dạng chữ" multiple defaultValue={["bold", "italic"]}>
              <ToggleGroupItem value="bold" icon={<TextBoldIcon />} accessibleLabel="In đậm" />
              <ToggleGroupItem value="italic" icon={<TextItalicIcon />} accessibleLabel="In nghiêng" />
              <ToggleGroupItem value="underline" icon={<TextUnderlineIcon />} accessibleLabel="Gạch chân" />
            </ToggleGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="xs (mặc định, như Figma) · sm · md · lg; đặt ở nhóm.">
            <div className="flex flex-col gap-lg">
              {SIZES.map((size) => (
                <div key={size} className="flex items-center gap-md">
                  <span className="w-8 text-sm text-tertiary">{size}</span>
                  <ToggleGroup aria-label={`Căn lề (${size})`} size={size} defaultValue={["left"]}>
                    <ToggleGroupItem value="left" icon={<TextAlignLeftIcon />} accessibleLabel={`Căn trái (${size})`} />
                    <ToggleGroupItem value="center" icon={<TextAlignCenterIcon />} accessibleLabel={`Căn giữa (${size})`} />
                    <ToggleGroupItem value="right" icon={<TextAlignRightIcon />} accessibleLabel={`Căn phải (${size})`} />
                  </ToggleGroup>
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="text" title="Có chữ" note="ToggleGroupItem nhận chữ và iconLeading như Toggle.">
            <ToggleGroup aria-label="Chế độ xem" size="sm" defaultValue={["grid"]}>
              <ToggleGroupItem value="grid" iconLeading={<GridIcon />}>
                Lưới
              </ToggleGroupItem>
              <ToggleGroupItem value="list">Danh sách</ToggleGroupItem>
            </ToggleGroup>
          </Section>

          <Section level={3} id="vertical" title="Dọc và khoá" note="orientation vertical: mũi tên lên xuống. disabled ở nhóm khoá mọi nút, ở một nút khoá riêng nút đó.">
            <div className="flex items-start gap-3xl">
              <ToggleGroup aria-label="Căn lề dọc" orientation="vertical" defaultValue={["center"]}>
                <ToggleGroupItem value="left" icon={<TextAlignLeftIcon />} accessibleLabel="Căn trái (dọc)" />
                <ToggleGroupItem value="center" icon={<TextAlignCenterIcon />} accessibleLabel="Căn giữa (dọc)" />
                <ToggleGroupItem value="right" icon={<TextAlignRightIcon />} accessibleLabel="Căn phải (dọc)" />
              </ToggleGroup>
              <ToggleGroup aria-label="Định dạng (khoá)" multiple disabled defaultValue={["bold"]}>
                <ToggleGroupItem value="bold" icon={<TextBoldIcon />} accessibleLabel="In đậm (khoá)" />
                <ToggleGroupItem value="italic" icon={<TextItalicIcon />} accessibleLabel="In nghiêng (khoá)" />
              </ToggleGroup>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "ToggleGroup", rows: GROUP_PROPS },
        { name: "ToggleGroupItem", rows: ITEM_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>size xs · sm · md · lg như Toggle; không có variant outline và spacing: Figma chỉ một kiểu, khe 4 px.</li>
          <li>Chọn nhiều là prop multiple của Base UI (shadcn bản Base UI cũng vậy).</li>
          <li>ToggleGroupItem nhận icon + accessibleLabel như Toggle, tự có tooltip.</li>
        </>
      }
      shadcnMap={TOGGLE_GROUP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>type single · multiple là prop multiple (false · true).</li>
          <li>multiple và một lựa chọn cùng vai trò: role group, nút aria-pressed (như shadcn, WAI-ARIA toolbar). Cần luôn có một lựa chọn thì dùng Segmented control.</li>
          <li>orientation vertical, loopFocus là thêm của code.</li>
        </>
      }
    />
  )
}
