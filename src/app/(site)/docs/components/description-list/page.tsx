import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { DESCRIPTION_LIST_SHADCN_MAP } from "@/lib/shadcn-map"
import { DescriptionList, DescriptionListItem } from "@/registry/healing/ui/description-list"

import { ActionExample } from "./examples"

export const metadata = docMetadata("/docs/components/description-list")

const PROPS_LIST = [
  ["layout", "horizontal (nhãn cột 160 ở sm, 200 ở md) · vertical (nhãn trên giá trị) · justified (giá trị căn phải) · grid (2 cột từ 768 px, không kẻ)", "horizontal"],
  ["size", "sm (Text sm, hàng cao 40) · md (Text md, cao 48)", "sm"],
  ["divider", "đường kẻ border-secondary giữa các mục", "true"],
] as const

const PROPS_ITEM = [
  ["label", "nhãn (dt)", ""],
  ["children", "giá trị (dd); trống thì hiện \"Not set\"", "\"Not set\""],
  ["emphasis", "dòng tổng: Semibold text-primary, kẻ border-primary; tối đa một, đặt cuối", "false"],
  ["action", "nút cuối hàng (ButtonUtility tertiary 4xs cho list sm, 3xs cho md: chép, mở liên kết)", ""],
] as const

const CODE = `import {
  DescriptionList,
  DescriptionListItem,
} from "@/components/ui/description-list"

<DescriptionList layout="justified">
  <DescriptionListItem label="Tạm tính">1.250.000 đ</DescriptionListItem>
  <DescriptionListItem label="Phí giao hàng">30.000 đ</DescriptionListItem>
  <DescriptionListItem label="Tổng cộng" emphasis>
    1.280.000 đ
  </DescriptionListItem>
</DescriptionList>`

const COMPOSITION = `DescriptionList (dl; layout, size, divider)
└── DescriptionListItem (div; emphasis)
    ├── dt: label
    └── dd: giá trị · action`

const COMPARE: readonly ComparisonItem[] = [
  ["description-list", "cặp nhãn và giá trị chỉ để đọc của một bản ghi: tóm tắt đơn hàng, hồ sơ, thông số."],
  ["list", "dòng bấm được để mở, chọn."],
  ["table", "nhiều bản ghi cần so sánh, sắp xếp theo cột."],
]

const PROFILE = [
  ["Họ tên", "Hoàng Linh"],
  ["Vai trò", "UX/UI designer"],
  ["Email", "linh@example.com"],
  ["Múi giờ", "GMT+7 (Hà Nội)"],
] as const

export default function DescriptionListPage() {
  return (
    <ComponentDoc
      slug="description-list"
      status="Stable"
      figmaNodeId="17013-295"
      description={
        <p>
          Danh sách cặp nhãn và giá trị chỉ để đọc: tóm tắt đơn hàng, biên lai, hồ sơ, cấu hình, thông số. Bốn cách xếp: nhãn một cột
          bên trái, nhãn trên giá trị, giá trị căn phải (biên lai) và lưới hai cột.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>HTML dl: nhãn là dt, giá trị là dd, mỗi cặp bọc trong div. Trình đọc báo cặp nhãn và giá trị; grid giữ thứ tự đọc trái sang phải, trên xuống dưới.</li>
          <li>Nhãn text-tertiary đạt tương phản 4,5:1. Đường kẻ chỉ trang trí.</li>
          <li>Giá trị trống hiện &quot;Not set&quot;, không để trống hay dấu gạch.</li>
          <li>Dòng tổng (emphasis) vẫn là dt, dd in đậm, không dùng thẻ heading.</li>
          <li>Nút hành động có tên nêu đối tượng (&quot;Copy order ID&quot;); chép xong báo &quot;Copied&quot; qua aria-live.</li>
        </>
      }
      comparison={<ComparisonList current="description-list" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="horizontal" title="Horizontal" note="Nhãn cột rộng 160 (sm), 200 (md), giá trị chiếm phần còn lại. Kẻ border-secondary giữa các mục.">
            <DescriptionList className="max-w-120">
              {PROFILE.map(([l, v]) => (
                <DescriptionListItem key={l} label={l}>
                  {v}
                </DescriptionListItem>
              ))}
            </DescriptionList>
          </Section>

          <Section level={3} id="justified" title="Justified" note="Nhãn ôm chữ (tối đa 200 ở sm, 240 ở md), giá trị căn phải; dòng tổng emphasis đặt cuối.">
            <DescriptionList layout="justified" className="max-w-120">
              <DescriptionListItem label="Tạm tính">1.250.000 đ</DescriptionListItem>
              <DescriptionListItem label="Phí giao hàng">30.000 đ</DescriptionListItem>
              <DescriptionListItem label="Giảm giá">-50.000 đ</DescriptionListItem>
              <DescriptionListItem label="Tổng cộng" emphasis>
                1.230.000 đ
              </DescriptionListItem>
            </DescriptionList>
          </Section>

          <Section level={3} id="vertical" title="Vertical" note="Nhãn trên giá trị, cách 2 px: cột hẹp, Drawer, giá trị dài.">
            <DescriptionList layout="vertical" className="max-w-80">
              <DescriptionListItem label="Địa chỉ giao">12 Nguyễn Huệ, phường Bến Nghé, quận 1, TP Hồ Chí Minh</DescriptionListItem>
              <DescriptionListItem label="Thời gian">Thứ Năm, 17/12/2026, 9:00 đến 11:00</DescriptionListItem>
            </DescriptionList>
          </Section>

          <Section level={3} id="grid" title="Grid" note="Hai cột từ 768 px (một cột trên mobile), cách 24 ngang, 4 dọc; mục vertical, không kẻ.">
            <DescriptionList layout="grid" className="max-w-120">
              {PROFILE.map(([l, v]) => (
                <DescriptionListItem key={l} label={l}>
                  {v}
                </DescriptionListItem>
              ))}
            </DescriptionList>
          </Section>

          <Section level={3} id="size" title="Size" note="md: Text md, hàng cao 48, nhãn cột 200.">
            <DescriptionList size="md" className="max-w-120">
              {PROFILE.slice(0, 2).map(([l, v]) => (
                <DescriptionListItem key={l} label={l}>
                  {v}
                </DescriptionListItem>
              ))}
            </DescriptionList>
          </Section>

          <Section level={3} id="action" title="Nút hành động và giá trị trống" note="action: ButtonUtility tertiary 4xs ở cuối hàng, khung cao bằng một dòng chữ (hàng vẫn cao 40). Giá trị trống hiện &quot;Not set&quot;.">
            <ActionExample />
          </Section>
        </>
      }
      api={[
        { name: "DescriptionList", rows: PROPS_LIST },
        { name: "DescriptionListItem", rows: PROPS_ITEM },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có Description list; Healing theo Figma (tương tự Ant Descriptions, Tailwind UI description lists).</li>
        </>
      }
      shadcnMap={DESCRIPTION_LIST_SHADCN_MAP}
      figmaDiff={
        <>
          <li>showDivider từng mục thành divider của danh sách (kẻ giữa các mục, mục đầu không kẻ); grid không kẻ.</li>
          <li>Set Description list item là DescriptionListItem; layout, size lấy từ danh sách.</li>
          <li>showAction là prop action nhận nút bất kỳ; dùng ButtonUtility tertiary 4xs (list sm), 3xs (md) như Figma.</li>
          <li>vertical: nút nằm cạnh giá trị (trong dd) thay vì giữa cả nhãn và giá trị, vì dl chỉ cho dt, dd trong mỗi mục.</li>
          <li>grid: hai cột từ 768 px, mobile một cột (Figma mục rộng 228 cố định).</li>
        </>
      }
    />
  )
}
