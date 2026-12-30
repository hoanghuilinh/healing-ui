import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import PencilIcon from "@healing-icons/react/outline/pencil"
import TrashIcon from "@healing-icons/react/outline/trash"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CARD_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  Card,
  CardAction,
  CardContent,
  CardCornerAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderMedia,
  CardHeading,
  CardTitle,
  type CardSize,
  type CardVariant,
} from "@/registry/healing/ui/card"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/registry/healing/ui/menu"

export const metadata = docMetadata("/docs/components/card")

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
const ACTION_PROPS = [["wrap", "boolean: dưới tablet (768 px) nhóm nút xuống dòng riêng dưới tiêu đề", "false"]] as const
const PART_PROPS = [["children, className", "nội dung, class thêm", "không có"]] as const

const CODE = `import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/components/ui/card"

<Card size="md">
  <CardHeader>
    <CardHeading>
      <CardTitle>Dự án Alpha</CardTitle>
      <CardDescription>Cập nhật 2 giờ trước</CardDescription>
    </CardHeading>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <Button hierarchy="secondary" size="sm">
      Huỷ
    </Button>
    <Button size="sm">Lưu</Button>
  </CardFooter>
</Card>`

const COMPOSITION = `Card
├── CardHeader
│   ├── CardHeaderMedia (tuỳ chọn: Avatar + CardHeading)
│   ├── CardHeading
│   │   ├── CardTitle
│   │   └── CardDescription
│   ├── CardAction wrap (nhóm nút)
│   └── CardAction (menu ⋮)
├── CardCornerAction (thẻ không header)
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
      <MenuTrigger render={<ButtonUtility size="3xs" hierarchy="tertiary" icon={<DotsVerticalIcon />} accessibleLabel={`Thêm hành động cho ${name}`} />} />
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
      status="Stable"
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

          <Section level={3} id="header-mobile" title="Header có avatar, nút, menu" note="CardHeaderMedia đặt Avatar cạnh tiêu đề (cách 8). CardAction wrap: dưới tablet nhóm nút xuống dòng riêng, menu ⋮ vẫn cạnh tiêu đề (Figma Card header breakpoint mobile). Thu hẹp cửa sổ để xem.">
            <Card>
              <CardHeader>
                <CardHeaderMedia>
                  <Avatar size="xl" shape="rounded">
                    <AvatarFallback>DA</AvatarFallback>
                  </Avatar>
                  <CardHeading>
                    <div className="flex items-center gap-sm">
                      <CardTitle>Dự án Alpha</CardTitle>
                      <Badge size="sm">12 thành viên</Badge>
                    </div>
                    <CardDescription>Theo dõi tiến độ, người phụ trách và hạn chót của dự án.</CardDescription>
                  </CardHeading>
                </CardHeaderMedia>
                <CardAction wrap>
                  <Button hierarchy="secondary" size="sm">
                    Xuất
                  </Button>
                  <Button size="sm">Thêm thành viên</Button>
                </CardAction>
                <CardAction>
                  <MoreMenu name="Dự án Alpha" />
                </CardAction>
              </CardHeader>
              <CardContent>Tiến độ 8 trên 12 việc; hạn chót thứ Sáu.</CardContent>
            </Card>
          </Section>

          <Section level={3} id="corner-action" title="Menu góc thẻ không header" note="CardCornerAction (Figma showCornerAction): nút ⋮ ở góc phải, cách mép bằng padding dọc của header theo size.">
            <div className="max-w-(--width-md)">
              <Card>
                <CardContent className="pe-[calc(var(--card-pad)+28px)]">Doanh thu tháng 12 tăng 18% so với tháng trước, cao nhất năm.</CardContent>
                <CardCornerAction>
                  <MoreMenu name="Doanh thu" />
                </CardCornerAction>
              </Card>
            </div>
          </Section>

          <Section level={3} id="brand" title="Trên nền brand" note="Nút ⋮ hierarchy tertiary trong CardAction, CardCornerAction tự đổi sang icon trắng. Footer: overlay cho nút phụ, secondary cho nút chính.">
            <div className="max-w-(--width-md)">
              <Card variant="brand">
                <CardHeader>
                  <CardHeading>
                    <CardTitle>Lời mời đang chờ</CardTitle>
                    <CardDescription>3 người chưa nhận lời mời vào nhóm.</CardDescription>
                  </CardHeading>
                  <CardAction>
                    <MoreMenu name="Lời mời đang chờ" />
                  </CardAction>
                </CardHeader>
                <CardContent>Lời mời hết hạn sau 7 ngày kể từ lúc gửi.</CardContent>
                <CardFooter>
                  <Button hierarchy="overlay" size="sm">
                    Để sau
                  </Button>
                  <Button hierarchy="secondary" size="sm">
                    Gửi lại
                  </Button>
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
        { name: "CardAction", rows: ACTION_PROPS },
        { name: "CardHeaderMedia, CardHeading, CardDescription, CardCornerAction, CardContent, CardFooter", rows: PART_PROPS },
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
          <li>showCornerAction là phần con CardCornerAction; Card header avatar=true là CardHeaderMedia bọc Avatar.</li>
          <li>Card header breakpoint không phải prop: CardAction wrap tự xuống dòng dưới tablet (768 px) như bản mobile.</li>
        </>
      }
    />
  )
}
