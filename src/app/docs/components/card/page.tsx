import type { Metadata } from "next"
import { DotsVerticalIcon, PencilIcon, TrashIcon } from "@healing-icons/react"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { CARD_SHADCN_MAP } from "@/lib/shadcn-map"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTitle,
  type CardSize,
  type CardVariant,
} from "@/registry/healing/ui/card"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/registry/healing/ui/menu"

export const metadata: Metadata = { title: "Card" }

const VARIANTS: readonly CardVariant[] = ["outline", "elevated", "filled", "plain", "tinted", "brand"]
const SIZES: readonly CardSize[] = ["xs", "sm", "md", "lg"]

const CARD_PROPS = [
  ["variant", "outline · elevated · filled · plain · tinted · brand (Figma style)", "outline"],
  ["size", "xs · sm · md · lg: padding 12, 16, 20, 24; bo 10, 12, 16, 20", "md"],
  ["selected", "boolean: thẻ đang chọn, viền border-brand 2 px (không có ở brand)", "false"],
  ["interactive", "boolean: cả thẻ bấm được (liên kết trong CardTitle), bật hover và vòng focus", "false"],
] as const

const HEADER_PROPS = [["divider", "boolean: đường kẻ dưới header", "true"]] as const
const TITLE_PROPS = [["level", "2 đến 6: cấp heading", "3"]] as const
const PART_PROPS = [["children, className", "nội dung, class thêm", "không có"]] as const

const CODE = `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardHeading, CardTitle } from "@/components/ui/card"

<Card size="md">
  <CardHeader>
    <CardHeading>
      <CardTitle>Dự án Alpha</CardTitle>
      <CardDescription>Cập nhật 2 giờ trước</CardDescription>
    </CardHeading>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <Button hierarchy="secondary" size="sm">Huỷ</Button>
    <Button size="sm">Lưu</Button>
  </CardFooter>
</Card>`

const COMPOSITION = `Card
├── CardHeader
│   ├── CardHeading
│   │   ├── CardTitle
│   │   └── CardDescription
│   └── CardAction
├── CardContent
└── CardFooter`

const COMPARE: readonly ComparisonItem[] = [
  ["card", "khung gom nội dung về một đối tượng: header, thân, footer."],
  ["alert", "thông báo trạng thái, có intent màu."],
  ["dialog", "khung nổi chặn trang, cần người dùng xử lý."],
]

function MoreMenu({ name }: { name: string }) {
  return (
    <Menu>
      <MenuTrigger render={<IconButton size="sm" hierarchy="tertiary" icon={<DotsVerticalIcon />} accessibleLabel={`Thêm hành động cho ${name}`} />} />
      <MenuContent align="end">
        <MenuItem>
          <PencilIcon />
          Đổi tên
        </MenuItem>
        <MenuItem>
          <TrashIcon />
          Xoá
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

function Sample({ variant = "outline", size = "md", title = "Dự án Alpha" }: { variant?: CardVariant; size?: CardSize; title?: string }) {
  return (
    <Card variant={variant} size={size} className="w-full">
      <CardHeader>
        <CardHeading>
          <CardTitle>{title}</CardTitle>
          <CardDescription>12 thành viên, cập nhật 2 giờ trước.</CardDescription>
        </CardHeading>
      </CardHeader>
      <CardContent>Tiến độ 8 trên 12 việc; hạn chót thứ Sáu.</CardContent>
    </Card>
  )
}

export default function CardPage() {
  return (
    <ComponentDoc
      slug="card"
      status="Aligned"
      figmaNodeId="16463-944"
      description={<p>Khung thẻ gom nội dung về một đối tượng (dự án, gói, chỉ số, widget): header, thân, footer chứa nút.</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>CardTitle là heading (mặc định h3) để thẻ có tên trong cấu trúc trang.</li>
          <li>
            Card bấm được: một liên kết chính đặt trong CardTitle, vùng bấm phủ cả thẻ; không lồng nút, liên kết khác (trừ CardAction và
            CardFooter nằm trên vùng bấm). Vòng focus quanh cả thẻ.
          </li>
          <li>Nhóm lựa chọn bằng thẻ: dùng role radio hoặc checkbox với aria-checked theo selected; selected có viền 2 px, không chỉ báo bằng màu.</li>
          <li>Nút ⋮ có tên (ví dụ &quot;Thêm hành động cho Dự án Alpha&quot;). Thẻ brand dùng chữ text-on-brand-solid.</li>
        </>
      }
      comparison={<ComparisonList current="card" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="variant" title="Variant" note="Chọn theo nền trang. outline: trang trắng. elevated: cạnh Sidebar, header có bóng. filled: trong Modal, Drawer. plain: trang nền xám. tinted: mẹo, gợi ý. brand: một widget nổi bật.">
            <div className="grid gap-2xl rounded-xl bg-secondary p-2xl tablet:grid-cols-2">
              {VARIANTS.map((v) => (
                <div key={v} className="flex flex-col gap-sm">
                  <span className="font-mono text-xs text-tertiary">{v}</span>
                  <Sample variant={v} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="Padding 12, 16, 20, 24; bo radius-lg, xl, 2xl, 3xl. xs cho ô nhỏ (KPI trên điện thoại); thường dùng md.">
            <div className="grid gap-2xl tablet:grid-cols-2">
              {SIZES.map((z) => (
                <div key={z} className="flex flex-col gap-sm">
                  <span className="font-mono text-xs text-tertiary">{z}</span>
                  <Sample size={z} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="header-footer" title="Header có hành động và footer" note="CardAction ở góc phải header (Badge, nút ⋮); CardFooter căn phải, có đường kẻ trên.">
            <div className="max-w-(--width-md)">
              <Card>
                <CardHeader>
                  <CardHeading>
                    <div className="flex items-center gap-sm">
                      <CardTitle>Thành viên</CardTitle>
                      <Badge size="sm">12</Badge>
                    </div>
                    <CardDescription>Người có quyền xem và sửa dự án.</CardDescription>
                  </CardHeading>
                  <CardAction>
                    <MoreMenu name="Thành viên" />
                  </CardAction>
                </CardHeader>
                <CardContent>Mời thêm người bằng email hoặc liên kết.</CardContent>
                <CardFooter>
                  <Button hierarchy="secondary" size="sm">
                    Xuất
                  </Button>
                  <Button size="sm">Thêm thành viên</Button>
                </CardFooter>
              </Card>
            </div>
          </Section>

          <Section level={3} id="interactive" title="Bấm được và đang chọn" note="interactive: liên kết trong CardTitle phủ cả thẻ, hover và focus theo variant. selected: viền border-brand 2 px.">
            <div className="grid gap-2xl tablet:grid-cols-2">
              <Card interactive>
                <CardHeader divider={false}>
                  <CardHeading>
                    <CardTitle>
                      <a href="#interactive">Gói Pro</a>
                    </CardTitle>
                    <CardDescription>Không giới hạn dự án, 10 thành viên.</CardDescription>
                  </CardHeading>
                </CardHeader>
              </Card>
              <Card selected>
                <CardHeader divider={false}>
                  <CardHeading>
                    <CardTitle>Gói Business</CardTitle>
                    <CardDescription>Đang chọn: hoá đơn doanh nghiệp, SSO.</CardDescription>
                  </CardHeading>
                </CardHeader>
              </Card>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Card", rows: CARD_PROPS },
        { name: "CardHeader", rows: HEADER_PROPS },
        { name: "CardTitle", rows: TITLE_PROPS },
        { name: "CardHeading, CardDescription, CardAction, CardContent, CardFooter", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Có variant (6, theo Figma style), size (4), selected, interactive; shadcn một kiểu và size default, sm.</li>
          <li>Thêm CardHeading bọc tiêu đề và mô tả để CardAction luôn ở góc phải; shadcn dùng grid trong CardHeader.</li>
          <li>CardHeader có đường kẻ dưới (divider) và CardFooter có đường kẻ trên như Figma.</li>
        </>
      }
      shadcnMap={CARD_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Prop style của Figma là variant trong code (style là prop có sẵn của React).</li>
          <li>Figma mặc định xs (kéo từ Assets); code mặc định md, cỡ thường dùng.</li>
          <li>state hover, focused là trạng thái thật khi interactive; showHeader, showFooter là có hay không phần con.</li>
          <li>showCornerAction (nút ⋮ cho thẻ không header) chưa thành phần con: đặt CardAction trong CardHeader không viền hoặc tự định vị.</li>
          <li>Card header breakpoint mobile (nút xuống dưới tiêu đề) và avatar=true chưa làm; ghép bằng className.</li>
        </>
      }
    />
  )
}
