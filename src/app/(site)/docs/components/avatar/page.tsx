import Link from "next/link"
// Badge icon của Figma (status top) là icon fill.
import PinTack2Icon from "@healing-icons/react/fill/pin-tack-2"
import PlusIcon from "@healing-icons/react/fill/plus"
import StarIcon from "@healing-icons/react/fill/star"
import XmarkIcon from "@healing-icons/react/fill/xmark"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { AVATAR_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"

export const metadata = docMetadata("/docs/components/avatar")

const SIZES = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"] as const
const COLORS = ["gray", "brand", "sky", "blue", "indigo", "purple", "pink", "orange"] as const
const STATUSES = ["online", "offline", "busy", "away"] as const
const LINK = "text-brand-secondary underline underline-offset-2"

const AVATAR_PROPS = [
  ["size", "2xs · xs · sm · md · lg · xl · 2xl · 3xl · 4xl · 5xl · 6xl: 16, 20, 24, 32, 40, 48, 56, 64, 72, 96, 160 px", "md"],
  ["shape", "circle (tròn) · rounded (vuông bo góc, có viền ngoài và bóng)", "circle"],
  ["color", "gray · brand · sky · blue · indigo · purple · pink · orange: màu nền, chữ của AvatarFallback", "gray"],
  ["ring", "vành nền trang quanh ảnh tròn, cho ảnh hồ sơ và ảnh nằm trên ảnh bìa; shape rounded luôn có", "false"],
] as const

const IMAGE_PROPS = [
  ["src", "đường dẫn ảnh", "không có"],
  ["alt", "mô tả ảnh; tên người (\"Ảnh của Linh\") hoặc \"\" nếu tên đã có cạnh avatar", "không có"],
  ["onLoadingStatusChange", "(status: idle · loading · loaded · error) => void", "không có"],
] as const

const FALLBACK_PROPS = [
  ["children", "chữ viết tắt (initials). Bỏ trống thì hiện hình giữ chỗ", "hình giữ chỗ"],
  ["placeholder", "hình giữ chỗ khi không có chữ: person (người) · company (công ty, tổ chức) · image (ảnh chưa tải hoặc lỗi)", "person"],
  ["delay", "số ms chờ trước khi hiện, tránh nháy khi ảnh tải nhanh", "0"],
] as const

const BADGE_PROPS = [
  ["status", "online · offline · busy · away · notification: chấm trạng thái; verified: con dấu đã xác minh. Bỏ trống thì badge chứa icon (children) hoặc logo (image)", "không có"],
  ["image", "logo hay ảnh nhỏ thay icon (img, Image, svg), ví dụ logo công ty; khung trắng, ảnh phủ kín hình tròn. Để alt=\"\" và ghi tên ở label", "không có"],
  ["position", "bottom (góc dưới phải) · top (góc trên phải)", "bottom"],
  ["color", "blue · violet · green · gray · red: nền badge icon", "blue"],
  ["label", "tên đọc cho trình đọc màn hình (role img). Status có sẵn tên (Online, Verified...), đổi ngôn ngữ bằng LabelsProvider; \"\" để ẩn", "theo status"],
  ["children", "icon từ @healing-icons/react khi không có status và image (ghim, yêu thích, thêm, bỏ)", "không có"],
] as const

const CODE = `import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

<Avatar size="lg">
  <AvatarImage src="/linh.jpg" alt="Ảnh của Linh" />
  <AvatarFallback>HL</AvatarFallback>
  <AvatarBadge status="online" />
</Avatar>`

const COMPOSITION = `Avatar (size, shape, color, ring)
├── AvatarImage
├── AvatarFallback (chữ viết tắt hoặc hình giữ chỗ)
└── AvatarBadge (status, icon hoặc logo; position bottom, top)`

const COMPARE: readonly ComparisonItem[] = [
  ["avatar", "ảnh, chữ viết tắt hoặc hình người đại diện cho một người, một tổ chức."],
  ["dot", "chấm màu đứng một mình cạnh chữ (trạng thái trong danh sách); trên avatar thì dùng AvatarBadge."],
  ["count-badge", "con số đếm (tin chưa đọc) cạnh icon hoặc chữ."],
]

export default function AvatarPage() {
  return (
    <ComponentDoc
      slug="avatar"
      status="Stable"
      figmaNodeId="14237-8818"
      description={
        <p>
          Hình đại diện của một người hay tổ chức: ảnh, chữ viết tắt (initials) hoặc hình giữ chỗ (người, công ty, ảnh) khi
          chưa có ảnh. Mười một cỡ từ 16 đến 160 px, hai hình tròn và vuông bo góc. Ảnh lỗi hoặc đang tải thì tự hiện fallback.
          Thêm chấm trạng thái (online, bận), dấu đã xác minh, icon (ghim, yêu thích) hoặc logo công ty bằng AvatarBadge.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>AvatarImage là thẻ img: luôn có alt. Tên người đã ghi ngay cạnh avatar thì đặt alt=&quot;&quot; để trình đọc không đọc hai lần.</li>
          <li>Chỉ có chữ viết tắt (không ảnh): đặt role=&quot;img&quot; và aria-label tên đầy đủ trên Avatar để trình đọc đọc &quot;Hoàng Linh&quot; thay vì &quot;H L&quot;. Màu fallback chỉ để trang trí.</li>
          <li>Base UI chỉ hiện ảnh khi đã tải xong; lỗi hoặc chậm thì hiện AvatarFallback, không có ảnh vỡ.</li>
          <li>Hình giữ chỗ là trang trí, trình đọc bỏ qua: không có tên người, tên công ty ngay cạnh thì đặt role=&quot;img&quot; và aria-label trên Avatar.</li>
          <li>AvatarBadge có status là role=&quot;img&quot; với tên trạng thái (&quot;Online&quot;, &quot;Verified&quot;); badge icon và logo cần label, không có label thì ẩn khỏi trình đọc.</li>
          <li>Trạng thái không chỉ dựa vào màu: busy có vạch ngang, away hình trăng khuyết, offline là vòng rỗng.</li>
          <li>Avatar không nhận focus. Bấm được (mở menu tài khoản) thì đặt trong Button hoặc làm trigger của Menu, tên nút là tên người.</li>
          <li>Nút chỉ có avatar chữ viết tắt: đặt aria-hidden trên Avatar, tên nút viết trong một span sr-only ngay cạnh. Đừng đặt aria-label trên nút: chữ nhìn thấy (&quot;HL&quot;) phải nằm trong tên nút thì người điều khiển bằng giọng nói mới gọi đúng.</li>
        </>
      }
      comparison={<ComparisonList current="avatar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="content" title="Ảnh, chữ viết tắt, hình giữ chỗ" note="Ảnh tải lỗi thì hiện AvatarFallback. Fallback không có chữ thì hiện hình giữ chỗ, chọn bằng placeholder: person (mặc định), company, image (Figma Avatar empty icon).">
            <div className="flex flex-wrap items-center gap-md">
              <Avatar size="lg">
                <AvatarImage src="/examples/avatar-1.svg" alt="Ảnh của An" />
                <AvatarFallback>AN</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarImage src="/examples/khong-co.png" alt="Ảnh của Bình" />
                <AvatarFallback>BT</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback />
              </Avatar>
              <Avatar size="lg" shape="rounded">
                <AvatarFallback placeholder="company" />
              </Avatar>
              <Avatar size="lg" shape="rounded">
                <AvatarFallback placeholder="image" />
              </Avatar>
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="2xs 16 px đến 6xl 160 px. Chữ viết tắt theo text style Figma: xs đến display lg; 2xs chỉ vừa một chữ nên tự lấy chữ đầu.">
            <div className="flex flex-col gap-lg">
              {(["circle", "rounded"] as const).map((shape) => (
                <div key={shape} className="flex flex-wrap items-end gap-md">
                  {SIZES.map((size) => (
                    <Avatar key={size} size={size} shape={shape} color="brand">
                      <AvatarFallback>HL</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="shape" title="Shape" note="circle: tròn, viền mảnh border-image. rounded: vuông bo góc, lớp ngoài bg-primary viền border-secondary_alt, lớp ảnh lùi vào và có bóng.">
            <div className="flex flex-wrap items-center gap-md">
              <Avatar size="2xl">
                <AvatarImage src="/examples/avatar-2.svg" alt="Ảnh của Chi" />
                <AvatarFallback>CH</AvatarFallback>
              </Avatar>
              <Avatar size="2xl" shape="rounded">
                <AvatarImage src="/examples/avatar-2.svg" alt="Ảnh của Chi (vuông)" />
                <AvatarFallback>CH</AvatarFallback>
              </Avatar>
              <Avatar size="2xl" shape="rounded">
                <AvatarFallback />
              </Avatar>
            </div>
          </Section>

          <Section level={3} id="color" title="Màu chữ viết tắt" note="Nền utility 200, chữ utility 800 (gray: neutral 200 và 700). Chọn màu theo người để dễ phân biệt.">
            <div className="flex flex-wrap items-center gap-md">
              {COLORS.map((color) => (
                <Avatar key={color} size="lg" color={color}>
                  <AvatarFallback>{color.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </Section>

          <Section level={3} id="status" title="Trạng thái" note="AvatarBadge status: online, offline, busy, away ở góc dưới; notification thường đặt position top. Logo công ty của người đó: truyền ảnh vào image và ghi label.">
            <div className="flex flex-wrap items-center gap-xl">
              {STATUSES.map((status) => (
                <Avatar key={status} size="xl">
                  <AvatarImage src="/examples/avatar-3.svg" alt="" />
                  <AvatarFallback>DM</AvatarFallback>
                  <AvatarBadge status={status} />
                </Avatar>
              ))}
              <Avatar size="xl" shape="rounded">
                <AvatarImage src="/examples/avatar-3.svg" alt="" />
                <AvatarFallback>DM</AvatarFallback>
                <AvatarBadge status="online" />
              </Avatar>
              <Avatar size="xl">
                <AvatarImage src="/examples/avatar-1.svg" alt="" />
                <AvatarFallback>DM</AvatarFallback>
                <AvatarBadge status="notification" position="top" />
              </Avatar>
              <Avatar size="xl">
                <AvatarImage src="/examples/avatar-2.svg" alt="" />
                <AvatarFallback>CH</AvatarFallback>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <AvatarBadge label="Healing Studio" image={<img src="/examples/logo.svg" alt="" />} />
              </Avatar>
            </div>
          </Section>

          <Section level={3} id="badge-icon" title="Badge icon" note="Figma Avatar status top. Đã xác minh: status verified (con dấu, có sẵn tên đọc). Ghim, yêu thích, thêm, bỏ: đặt icon làm children, chọn color, ghi label.">
            <div className="flex flex-wrap items-center gap-xl">
              <Avatar size="2xl">
                <AvatarImage src="/examples/avatar-1.svg" alt="Ảnh của An" />
                <AvatarFallback>AN</AvatarFallback>
                <AvatarBadge status="verified" position="top" />
              </Avatar>
              <Avatar size="2xl">
                <AvatarImage src="/examples/avatar-2.svg" alt="Ảnh của Chi" />
                <AvatarFallback>CH</AvatarFallback>
                <AvatarBadge position="top" color="violet" label="Đã ghim">
                  <PinTack2Icon />
                </AvatarBadge>
              </Avatar>
              <Avatar size="2xl">
                <AvatarImage src="/examples/avatar-3.svg" alt="Ảnh của Dũng" />
                <AvatarFallback>DM</AvatarFallback>
                <AvatarBadge position="top" color="green" label="Yêu thích">
                  <StarIcon />
                </AvatarBadge>
              </Avatar>
              <Avatar size="2xl" color="sky">
                <AvatarFallback>EM</AvatarFallback>
                <AvatarBadge position="top" color="gray" label="Thêm">
                  <PlusIcon />
                </AvatarBadge>
              </Avatar>
              <Avatar size="2xl" color="pink">
                <AvatarFallback>GH</AvatarFallback>
                <AvatarBadge position="top" color="red" label="Bỏ">
                  <XmarkIcon />
                </AvatarBadge>
              </Avatar>
            </div>
          </Section>

          <Section level={3} id="label-group" title="Avatar kèm tên" note="Figma Avatar label group (Blocks): Avatar cách chữ 8; sm avatar 32, tên Text sm Semibold, dòng phụ xs; md avatar 40, sm và sm; lg avatar 48, md và md. Tên text-primary, dòng phụ text-tertiary. Trong danh sách dùng List.">
            <div data-slot="avatar-label-examples" className="flex flex-wrap items-center gap-3xl">
              {(
                [
                  ["sm", "md", "text-sm", "text-xs"],
                  ["md", "lg", "text-sm", "text-sm"],
                  ["lg", "xl", "text-md", "text-md"],
                ] as const
              ).map(([group, size, name, sub]) => (
                <div key={group} data-size={group} className="flex items-center gap-md">
                  <Avatar size={size}>
                    <AvatarImage src="/examples/avatar-1.svg" alt="" />
                    <AvatarFallback>HL</AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-col">
                    <span className={`${name} truncate font-semibold text-primary`}>Hoàng Linh</span>
                    <span className={`${sub} truncate text-tertiary`}>linh@healing.studio</span>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="profile" title="Ảnh hồ sơ" note="Figma Avatar profile photo sm, md, lg là size 4xl (72), 5xl (96), 6xl (160) kèm ring: vành nền trang và bóng tách ảnh khỏi ảnh bìa. shape rounded có sẵn vành. Đặt trên ảnh bìa: xem Page header.">
            <div className="flex flex-wrap items-end gap-3xl">
              <Avatar size="4xl" ring>
                <AvatarImage src="/examples/avatar-2.svg" alt="Ảnh hồ sơ cỡ nhỏ" />
                <AvatarFallback>HL</AvatarFallback>
                <AvatarBadge status="verified" />
              </Avatar>
              <Avatar size="5xl" ring>
                <AvatarImage src="/examples/avatar-2.svg" alt="Ảnh hồ sơ cỡ vừa" />
                <AvatarFallback>HL</AvatarFallback>
                <AvatarBadge status="verified" />
              </Avatar>
              <Avatar size="6xl" ring>
                <AvatarImage src="/examples/avatar-2.svg" alt="Ảnh hồ sơ cỡ lớn" />
                <AvatarFallback>HL</AvatarFallback>
                <AvatarBadge status="verified" />
              </Avatar>
              <Avatar size="6xl" shape="rounded">
                <AvatarFallback />
              </Avatar>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Avatar", rows: AVATAR_PROPS },
        { name: "AvatarImage", rows: IMAGE_PROPS },
        { name: "AvatarFallback", rows: FALLBACK_PROPS },
        { name: "AvatarBadge", rows: BADGE_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>size 11 cỡ (2xs đến 6xl) theo Figma; shadcn có sm, default, lg.</li>
          <li>Thêm shape (circle, rounded), ring (vành quanh ảnh hồ sơ) và color cho fallback.</li>
          <li>AvatarFallback không có chữ thì hiện hình giữ chỗ (placeholder person, company, image).</li>
          <li>AvatarBadge có status (online, offline, busy, away, notification, verified), image (logo), position (bottom, top), color và label; shadcn chỉ là span tự tô màu.</li>
          <li>
            AvatarGroup, AvatarGroupCount nằm ở tệp riêng, thêm nút mời người và danh sách cho trình đọc: xem{" "}
            <Link href="/docs/components/avatar-group" className={LINK}>
              Avatar group
            </Link>
            .
          </li>
        </>
      }
      shadcnMap={AVATAR_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Ba set Avatar status bottom, top, icon gộp vào AvatarBadge; Avatar empty icon là AvatarFallback không có chữ, chọn hình bằng placeholder.</li>
          <li>content image, initials, placeholder không là prop: do có AvatarImage, có chữ hay không quyết định.</li>
          <li>Avatar profile photo là size 4xl, 5xl, 6xl kèm ring (không có component riêng).</li>
          <li>Chấm trạng thái vẽ phẳng: bỏ lớp phản chiếu (Reflection) và bóng 3% của Figma, vì ở chấm 3 đến 12 px hai lớp đó chỉ làm màu trạng thái nhạt đi.</li>
        </>
      }
    />
  )
}
