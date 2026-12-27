import BulletListIcon from "@healing-icons/react/outline/bullet-list"
import Grid2Icon from "@healing-icons/react/outline/grid-2"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SEGMENTED_CONTROL_SHADCN_MAP } from "@/lib/shadcn-map"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { Label } from "@/registry/healing/ui/label"
import { SegmentedControl, SegmentedControlItem } from "@/registry/healing/ui/segmented-control"

export const metadata = docMetadata("/docs/components/segmented-control")

const PROPS = [
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44 px như Button, Input cùng size", "xs"],
  ["type", "default · overlay (trên ảnh tối) · overlay-light (trên ảnh sáng)", "default"],
  ["value, defaultValue, onValueChange", "lựa chọn đang chọn (như Radio group)", ""],
  ["disabled", "tắt cả nhóm", "false"],
  ["aria-label, aria-labelledby", "tên của nhóm (bắt buộc một trong hai)", ""],
] as const

const ITEM_PROPS = [
  ["value", "giá trị của lựa chọn", ""],
  ["iconOnly", "chỉ icon: mục vuông; bắt buộc aria-label", "false"],
  ["disabled", "tắt riêng mục này", "false"],
] as const

const CODE = `import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

<SegmentedControl size="md" defaultValue="week" aria-label="Kỳ báo cáo">
  <SegmentedControlItem value="day">Ngày</SegmentedControlItem>
  <SegmentedControlItem value="week">Tuần</SegmentedControlItem>
  <SegmentedControlItem value="month">Tháng</SegmentedControlItem>
</SegmentedControl>`

const COMPOSITION = `SegmentedControl (size, type, value)
└── SegmentedControlItem (value, iconOnly)
    └── icon, chữ, Count badge`

const COMPARE: readonly ComparisonItem[] = [
  ["segmented-control", "chọn đúng một cách xem, kỳ, đơn vị của cùng nội dung (role radio)."],
  ["tabs", "chuyển giữa các khung nội dung khác nhau."],
  ["toggle-group", "bật tắt định dạng trên thanh công cụ (aria-pressed)."],
  ["button-group", "hành động một lần, bước tăng giảm."],
  ["select", "hơn 5 lựa chọn."],
]

const PERIODS = [
  ["day", "Ngày"],
  ["week", "Tuần"],
  ["month", "Tháng"],
] as const

function Periods() {
  return PERIODS.map(([v, l]) => (
    <SegmentedControlItem key={v} value={v}>
      {l}
    </SegmentedControlItem>
  ))
}

export default function SegmentedControlPage() {
  return (
    <ComponentDoc
      slug="segmented-control"
      status="Stable"
      figmaNodeId="18271-273"
      description={
        <p>
          Nhóm 2 đến 5 lựa chọn loại trừ nhau trên một rãnh: chọn đúng một cách xem, kỳ hoặc đơn vị của cùng một nội dung (Ngày, Tuần,
          Tháng; Lưới, Danh sách). Mục đang chọn nổi lên bằng nền, viền và chữ đậm hơn.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;radiogroup&quot;, mỗi mục role=&quot;radio&quot; với aria-checked. Tab vào mục đang chọn; mũi tên trái phải đổi lựa chọn.</li>
          <li>Nhóm cần tên: aria-label, hoặc Label có id rồi aria-labelledby.</li>
          <li>Mục chọn có nền, viền và chữ 600 (mục khác 500), không chỉ đổi màu.</li>
          <li>Mục chỉ icon cần aria-label. Count badge nằm trong tên đọc (ví dụ aria-label=&quot;Nhắc tên, 3 chưa đọc&quot;).</li>
        </>
      }
      comparison={<ComparisonList current="segmented-control" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Mọi mục rộng bằng nhau theo mục có chữ dài nhất, tối thiểu 80 px. Có nhãn phía trên: Label id + aria-labelledby, cách 6.">
            <div className="flex flex-col gap-sm">
              <Label id="period-label">Kỳ báo cáo</Label>
              <SegmentedControl size="md" defaultValue="week" aria-labelledby="period-label">
                <Periods />
              </SegmentedControl>
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="xs 32 (mặc định), sm 36, md 40, lg 44: bằng Button, Input cùng size.">
            <div className="flex flex-col items-start gap-xl">
              {(["xs", "sm", "md", "lg"] as const).map((size) => (
                <SegmentedControl key={size} size={size} defaultValue="day" aria-label={`Kỳ, size ${size}`}>
                  <Periods />
                </SegmentedControl>
              ))}
            </div>
          </Section>

          <Section level={3} id="icon" title="Icon và chỉ icon" note="Icon trước chữ (16 px ở xs, sm; 20 px ở md, lg). iconOnly: mục vuông, cần aria-label.">
            <div className="flex flex-wrap items-center gap-xl">
              <SegmentedControl size="md" defaultValue="grid" aria-label="Cách xem">
                <SegmentedControlItem value="grid">
                  <Grid2Icon />
                  Lưới
                </SegmentedControlItem>
                <SegmentedControlItem value="list">
                  <BulletListIcon className="rtl:-scale-x-100" />
                  Danh sách
                </SegmentedControlItem>
              </SegmentedControl>
              <SegmentedControl size="md" defaultValue="grid" aria-label="Cách xem, chỉ icon">
                <SegmentedControlItem value="grid" iconOnly aria-label="Lưới">
                  <Grid2Icon />
                </SegmentedControlItem>
                <SegmentedControlItem value="list" iconOnly aria-label="Danh sách">
                  <BulletListIcon className="rtl:-scale-x-100" />
                </SegmentedControlItem>
              </SegmentedControl>
            </div>
          </Section>

          <Section level={3} id="badge" title="Count badge" note="Figma showBadge: Count badge sau chữ, chỉ ở type default. Số nằm trong tên đọc.">
            <SegmentedControl size="md" defaultValue="all" aria-label="Thông báo">
              <SegmentedControlItem value="all">Tất cả</SegmentedControlItem>
              <SegmentedControlItem value="mentions" aria-label="Nhắc tên, 3 chưa đọc">
                Nhắc tên
                <CountBadge count={3} color="gray" type="soft" aria-hidden />
              </SegmentedControlItem>
            </SegmentedControl>
          </Section>

          <Section level={3} id="fill" title="Chia đều bề ngang" note="className=&quot;w-full&quot;: các mục giãn đều.">
            <SegmentedControl size="md" defaultValue="month" className="w-full" aria-label="Kỳ, chia đều">
              <Periods />
            </SegmentedControl>
          </Section>

          <Section level={3} id="overlay" title="Trên ảnh, video" note="overlay trên ảnh tối (chữ trắng, mục chọn nền sáng chữ đen); overlay-light trên ảnh sáng. Giữ nguyên ở sáng và tối.">
            <div className="grid gap-xl tablet:grid-cols-2">
              <div className="flex items-center rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
                <SegmentedControl size="md" type="overlay" defaultValue="map" aria-label="Kiểu bản đồ">
                  <SegmentedControlItem value="map">Bản đồ</SegmentedControlItem>
                  <SegmentedControlItem value="satellite">Vệ tinh</SegmentedControlItem>
                </SegmentedControl>
              </div>
              <div className="flex items-center rounded-xl bg-(image:--gradient-neutral-50-200-180deg) p-3xl">
                <SegmentedControl size="md" type="overlay-light" defaultValue="map" aria-label="Kiểu bản đồ, nền sáng">
                  <SegmentedControlItem value="map">Bản đồ</SegmentedControlItem>
                  <SegmentedControlItem value="satellite">Vệ tinh</SegmentedControlItem>
                </SegmentedControl>
              </div>
            </div>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="Tắt một mục: mờ 50%, bỏ qua khi đi bằng mũi tên.">
            <SegmentedControl size="md" defaultValue="day" aria-label="Kỳ, có mục tắt">
              <SegmentedControlItem value="day">Ngày</SegmentedControlItem>
              <SegmentedControlItem value="week">Tuần</SegmentedControlItem>
              <SegmentedControlItem value="year" disabled>
                Năm
              </SegmentedControlItem>
            </SegmentedControl>
          </Section>
        </>
      }
      api={[
        { name: "SegmentedControl", rows: PROPS },
        { name: "SegmentedControlItem", rows: ITEM_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có Segmented control (thường dùng Tabs hoặc Toggle group); Healing tách riêng vì là chọn một (role radio), khác Toggle group (aria-pressed) và Tabs (chuyển khung nội dung).</li>
        </>
      }
      shadcnMap={SEGMENTED_CONTROL_SHADCN_MAP}
      figmaDiff={
        <>
          <li>showLabel: dùng Label có id và aria-labelledby (hoặc Field) thay cho .Label lồng sẵn.</li>
          <li>showIcon, showBadge: đặt icon, Count badge làm con của mục. selected là value của nhóm.</li>
        </>
      }
    />
  )
}
