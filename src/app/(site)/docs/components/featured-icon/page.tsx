import CircleCheckIcon from "@healing-icons/react/outline/circle-check"
import CircleInfoIcon from "@healing-icons/react/outline/circle-info"
import RocketIcon from "@healing-icons/react/outline/rocket"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import TriangleWarningIcon from "@healing-icons/react/outline/triangle-warning"
import CircleCheckFillIcon from "@healing-icons/react/fill/circle-check"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { FeaturedIcon, type FeaturedIconColor, type FeaturedIconType } from "@/registry/healing/ui/featured-icon"

export const metadata = docMetadata("/docs/components/featured-icon")

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const
const TYPES: readonly FeaturedIconType[] = ["soft", "solid", "modern", "modern-neue", "gradient", "halo", "outline"]
const COLORS: readonly FeaturedIconColor[] = [
  "brand",
  "gray",
  "error",
  "warning",
  "success",
  "slate",
  "sky",
  "blue",
  "indigo",
  "purple",
  "pink",
  "orange",
]

const PROPS = [
  ["size", "xs · sm · md · lg · xl · 2xl: khung 24, 32, 40, 48, 56, 80 px; icon bằng nửa khung", "md"],
  ["type", "soft (nền nhạt) · solid (nền đậm) · modern (nền trắng, viền) · modern-neue (đĩa nổi) · gradient (đĩa đậm trong vòng nhạt) · halo (đĩa trắng có quầng) · outline (hai vòng viền)", "soft"],
  ["color", "brand · gray · error · warning · success · slate · sky · blue · indigo · purple · pink · orange", "brand"],
  ["children", "icon từ @healing-icons/react; solid và cỡ xs, sm nên dùng icon fill", "bắt buộc"],
  ["accessibleLabel", "chỉ khi icon mang nghĩa duy nhất (không có chữ cạnh bên): gắn role=\"img\" và tên đọc", "không (icon ẩn với trình đọc)"],
  ["gradientMask", "type gradient: vòng ngoài mờ dần ở mép", "true"],
] as const

const CODE = `import TriangleWarningIcon from "@healing-icons/react/outline/triangle-warning"
import { FeaturedIcon } from "@/components/ui/featured-icon"

<FeaturedIcon color="warning">
  <TriangleWarningIcon />
</FeaturedIcon>`

const COMPOSITION = `FeaturedIcon (size, type, color)
└── icon (children)`

const COMPARE: readonly ComparisonItem[] = [
  ["featured-icon", "icon trang trí lớn trong khung tròn, đầu Dialog, Alert, Empty state, mục tính năng; không bấm được."],
  ["avatar", "ảnh hoặc chữ viết tắt của một người, một tổ chức."],
  ["icon-button", "nút chỉ có icon, bấm được."],
]

export default function FeaturedIconPage() {
  return (
    <ComponentDoc
      slug="featured-icon"
      status="Stable"
      figmaNodeId="1102-5338"
      description={
        <p>
          Icon nổi bật đặt trong khung tròn có màu, để mở đầu một khối: hộp thoại, thông báo, trạng thái trống, mục tính năng. Sáu
          cỡ từ 24 đến 80 px, bảy kiểu khung và mười hai màu (năm màu trạng thái, bảy màu phân loại khớp Badge).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Mặc định icon ẩn với trình đọc (aria-hidden): tiêu đề, nội dung bên cạnh đã nói nghĩa.</li>
          <li>Icon đứng một mình mang nghĩa thì truyền accessibleLabel (role=&quot;img&quot;).</li>
          <li>Màu error, warning không phải cách duy nhất báo trạng thái: tiêu đề, nội dung phải nói rõ.</li>
        </>
      }
      comparison={<ComparisonList current="featured-icon" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="type" title="Type" note="Bảy kiểu khung, cỡ lg. Dialog header dùng soft (trạng thái) và modern gray (trung tính); halo cho minh hoạ lớn ở Empty state.">
            <div className="flex flex-wrap items-center gap-2xl">
              {TYPES.map((type) => (
                <FeaturedIcon key={type} type={type} size="lg" title={type}>
                  {type === "solid" ? <CircleCheckFillIcon /> : <RocketIcon />}
                </FeaturedIcon>
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="Khung 24, 32, 40, 48, 56, 80 px; icon bằng nửa khung. Cỡ khung khớp chiều cao khối chữ đi kèm: tiêu đề kèm mô tả dùng sm, md; khối lớn dùng lg trở lên.">
            <div className="flex flex-col gap-xl">
              {(["soft", "outline", "halo"] as const).map((type) => (
                <div key={type} className="flex flex-wrap items-center gap-xl">
                  {SIZES.map((size) => (
                    <FeaturedIcon key={size} type={type} size={size}>
                      <SparkleIcon />
                    </FeaturedIcon>
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="color" title="Color" note="Màu qua họ Utility: gray là Neutral, error Red, warning Yellow, success Green; bảy màu phân loại theo tên, khớp Badge.">
            <div className="flex flex-col gap-xl">
              {(["soft", "solid", "gradient"] as const).map((type) => (
                <div key={type} className="flex flex-wrap items-center gap-md">
                  {COLORS.map((color) => (
                    <FeaturedIcon key={color} type={type} color={color} size="md">
                      {type === "solid" ? <CircleCheckFillIcon /> : <CircleInfoIcon />}
                    </FeaturedIcon>
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="status" title="Trạng thái" note="Cách Dialog header, Alert dùng: soft theo màu trạng thái, chữ bên cạnh nói nghĩa.">
            <div className="flex flex-col gap-xl">
              {(
                [
                  ["error", "Không lưu được", TriangleWarningIcon],
                  ["warning", "Sắp hết dung lượng", TriangleWarningIcon],
                  ["success", "Đã gửi lời mời", CircleCheckIcon],
                  ["brand", "Có bản cập nhật mới", CircleInfoIcon],
                ] as const
              ).map(([color, text, Icon]) => (
                <div key={color} className="flex items-center gap-xl">
                  <FeaturedIcon color={color}>
                    <Icon />
                  </FeaturedIcon>
                  <p className="text-sm font-semibold text-primary">{text}</p>
                </div>
              ))}
            </div>
          </Section>
        </>
      }
      api={[{ name: "FeaturedIcon", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn không có component này (ví dụ Empty, Alert tự vẽ khung icon). Healing tách riêng vì Dialog, Alert, Empty state dùng chung một bộ cỡ, kiểu, màu theo Figma.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Cỡ mặc định md (Figma mặc định xs vì kéo từ Assets ra là cỡ nhỏ nhất); Figma ghi thường dùng md.</li>
          <li>Không có type emoji: thư viện không dùng emoji làm icon.</li>
          <li>halo: bóng Figma dùng biến Shadow/4 chưa xuất sang code; code dùng màu icon 4% cho cả bảy lớp.</li>
          <li>Slot icon thành children.</li>
        </>
      }
    />
  )
}
