import type { Metadata } from "next"
import { CloudSlashIcon, FolderIcon, LockIcon, MagnifierIcon, PlusIcon } from "@healing-icons/react"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { EMPTY_STATE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { Card } from "@/registry/healing/ui/card"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
  type EmptyStateSize,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"

export const metadata: Metadata = { title: "Empty state" }

const ROOT_PROPS = [
  ["size", "xs (trong menu, popover) · sm · md · lg: tiêu đề 14, 16, 18, 20; phần đầu cách nút 12, 24, 32, 32; dùng Button cùng size", "sm"],
  ["align", "center · left (trong thẻ, bảng, panel)", "center"],
] as const
const PART_PROPS = [
  ["EmptyStateHeader", "phần đầu: media, tiêu đề, mô tả; chữ rộng tối đa 352", "không có"],
  ["EmptyStateMedia", "hình đầu (Featured icon sm ở size xs, lg ở sm và md, xl ở lg); aria-hidden", "không có"],
  ["EmptyStateTitle", "tiêu đề Semibold; as h2 · h3 · h4 · p đổi thẻ theo cấp trang", "h3"],
  ["EmptyStateDescription", "mô tả text-tertiary; link bên trong gạch chân", "không có"],
  ["EmptyStateContent", "hàng nút: nút phụ trước, nút chính sau, khe 12; dưới 768 px xếp dọc, nút chính trên", "không có"],
] as const

const CODE = `import { Button } from "@/components/ui/button"
import {
  EmptyState, EmptyStateContent, EmptyStateDescription, EmptyStateHeader, EmptyStateMedia, EmptyStateTitle,
} from "@/components/ui/empty-state"
import { FeaturedIcon } from "@/components/ui/featured-icon"

<EmptyState>
  <EmptyStateHeader>
    <EmptyStateMedia>
      <FeaturedIcon size="lg" color="gray" type="modern"><FolderIcon /></FeaturedIcon>
    </EmptyStateMedia>
    <EmptyStateTitle>Chưa có dự án</EmptyStateTitle>
    <EmptyStateDescription>Tạo dự án đầu tiên để bắt đầu theo dõi công việc.</EmptyStateDescription>
  </EmptyStateHeader>
  <EmptyStateContent>
    <Button size="sm" hierarchy="secondary">Tìm hiểu thêm</Button>
    <Button size="sm">Tạo dự án</Button>
  </EmptyStateContent>
</EmptyState>`

const COMPOSITION = `EmptyState (size, align)
├── EmptyStateHeader
│   ├── EmptyStateMedia
│   ├── EmptyStateTitle
│   └── EmptyStateDescription
└── EmptyStateContent
    ├── Button (hierarchy secondary)
    └── Button`

const COMPARE: readonly ComparisonItem[] = [
  ["empty-state", "vùng nội dung không có gì để hiện: chưa có dữ liệu, không có kết quả, lỗi tải, không có quyền."],
  ["alert", "báo một việc trong khi nội dung vẫn hiện (lưu thất bại, sắp hết hạn)."],
  ["skeleton", "nội dung đang tải, sắp có; không dùng Empty state lúc đang tải."],
]

function Example({
  size = "sm",
  align = "center",
  icon = <FolderIcon />,
  error = false,
  title = "Chưa có dự án",
  description = "Tạo dự án đầu tiên để bắt đầu theo dõi công việc của nhóm.",
  actions,
}: {
  size?: EmptyStateSize
  align?: "center" | "left"
  icon?: React.ReactNode
  error?: boolean
  title?: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <EmptyState size={size} align={align}>
      <EmptyStateHeader>
        <EmptyStateMedia>
          <FeaturedIcon size={size === "lg" ? "xl" : "lg"} color={error ? "error" : "gray"} type={error ? "soft" : "modern"}>
            {icon}
          </FeaturedIcon>
        </EmptyStateMedia>
        <EmptyStateTitle>{title}</EmptyStateTitle>
        <EmptyStateDescription>{description}</EmptyStateDescription>
      </EmptyStateHeader>
      {actions === undefined ? (
        <EmptyStateContent>
          <Button size={size} hierarchy="secondary">
            Tìm hiểu thêm
          </Button>
          <Button size={size} iconLeading={<PlusIcon />}>
            Tạo dự án
          </Button>
        </EmptyStateContent>
      ) : (
        actions
      )}
    </EmptyState>
  )
}

export default function EmptyStatePage() {
  return (
    <ComponentDoc
      slug="empty-state"
      status="Stable"
      figmaNodeId="1182-317"
      description={
        <p>
          Thay cho vùng nội dung khi không có gì để hiện: hình đầu (Featured icon), tiêu đề, mô tả lý do và việc có thể làm,
          hàng nút. Bốn cỡ, canh giữa hoặc canh trái; lỗi tải, không có quyền dùng Featured icon màu error.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Tiêu đề là heading (mặc định h3): đổi bằng <code>as</code> cho đúng cấp trong trang để người dùng trình đọc tìm thấy.</li>
          <li>Hình đầu là trang trí (aria-hidden); mọi thông tin nằm trong tiêu đề và mô tả.</li>
          <li>Kết quả tìm kiếm rỗng xuất hiện sau khi gõ: đặt Empty state trong vùng có <code>role=&quot;status&quot;</code> (hoặc aria-live polite) để được đọc lên.</li>
          <li>Nút chính ghi rõ việc (Tạo dự án, Xoá bộ lọc), không ghi chung chung (OK, Tiếp tục).</li>
        </>
      }
      comparison={<ComparisonList current="empty-state" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Lần đầu dùng" note="Featured icon gray modern, nút phụ và nút chính. Dưới 768 px hai nút xếp dọc, nút chính trên.">
            <Example />
          </Section>
          <Section level={3} id="size" title="Cỡ" note="size sm, md, lg: tiêu đề 16, 18, 20; Featured icon lg (sm, md) hoặc xl (lg); Button cùng size.">
            <div className="flex flex-col gap-6xl">
              <Example size="md" />
              <Example size="lg" />
            </div>
          </Section>
          <Section level={3} id="xs" title="Trong menu, popover" note="size xs: tiêu đề 14, Featured icon sm, khoảng cách 12. Trái: danh sách tìm không ra (Combobox); phải: bộ lọc còn trống, canh trái, không có hình.">
            <div className="flex flex-wrap items-start gap-3xl">
              <div className="w-80 rounded-lg border border-secondary-alt bg-primary px-2xl py-3xl shadow-lg">
                <EmptyState size="xs">
                  <EmptyStateHeader>
                    <EmptyStateMedia>
                      <FeaturedIcon size="sm" color="gray" type="modern">
                        <MagnifierIcon />
                      </FeaturedIcon>
                    </EmptyStateMedia>
                    <EmptyStateTitle as="p">Không có quốc gia khớp</EmptyStateTitle>
                    <EmptyStateDescription>Thử tên khác hoặc tìm theo khu vực.</EmptyStateDescription>
                  </EmptyStateHeader>
                  <EmptyStateContent>
                    <Link size="xs">Xoá chữ tìm</Link>
                  </EmptyStateContent>
                </EmptyState>
              </div>
              <div className="w-80 rounded-md border border-secondary-alt bg-primary p-2xl shadow-lg">
                <EmptyState size="xs" align="left">
                  <EmptyStateHeader>
                    <EmptyStateTitle as="p">Chưa có bộ lọc</EmptyStateTitle>
                    <EmptyStateDescription>Thêm bộ lọc để thu gọn danh sách.</EmptyStateDescription>
                  </EmptyStateHeader>
                  <EmptyStateContent>
                    <Button size="xs" hierarchy="secondary" iconLeading={<PlusIcon />}>
                      Thêm bộ lọc
                    </Button>
                  </EmptyStateContent>
                </EmptyState>
              </div>
            </div>
          </Section>
          <Section level={3} id="no-results" title="Không có kết quả" note="Icon kính lúp; một nút xoá bộ lọc.">
            <Example
              icon={<MagnifierIcon />}
              title="Không có kết quả cho “thiết kế”"
              description="Thử từ khoá khác hoặc bỏ bớt bộ lọc."
              actions={
                <EmptyStateContent>
                  <Button size="sm" hierarchy="secondary">
                    Xoá bộ lọc
                  </Button>
                </EmptyStateContent>
              }
            />
          </Section>
          <Section level={3} id="error" title="Lỗi tải, không có quyền" note="Figma tone=error: Featured icon error soft.">
            <div className="flex flex-col gap-6xl">
              <Example
                error
                icon={<CloudSlashIcon />}
                title="Không tải được dự án"
                description="Kiểm tra kết nối mạng rồi thử lại."
                actions={
                  <EmptyStateContent>
                    <Button size="sm" hierarchy="secondary">
                      Thử lại
                    </Button>
                  </EmptyStateContent>
                }
              />
              <Example
                error
                icon={<LockIcon />}
                title="Bạn chưa có quyền xem"
                description="Nhờ quản trị viên mời bạn vào không gian này."
                actions={
                  <EmptyStateContent>
                    <Link href="#error">Gửi yêu cầu truy cập</Link>
                  </EmptyStateContent>
                }
              />
            </div>
          </Section>
          <Section level={3} id="left" title="Canh trái trong thẻ" note="align left cho thẻ, bảng, panel dashboard.">
            <Card className="max-w-120 p-4xl">
              <Example align="left" title="Chưa có hoạt động" description="Hoạt động của nhóm sẽ hiện ở đây khi có người cập nhật dự án." />
            </Card>
          </Section>
        </>
      }
      api={[
        { name: "EmptyState", rows: ROOT_PROPS },
        { name: "Phần con", rows: PART_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Tên Empty state: &ldquo;Empty&rdquo; là tính từ, khó tìm; Atlassian, Polaris, Carbon gọi Empty state.</li>
          <li>Thêm size xs, sm, md, lg và align center, left theo Figma; shadcn chỉ có một cỡ canh giữa.</li>
          <li>EmptyStateMedia không có variant: đặt Featured icon (hoặc ảnh, nhóm avatar) bên trong.</li>
          <li>EmptyStateContent là hàng nút, xếp dọc trên mobile (nút chính trên) theo Figma.</li>
        </>
      }
      shadcnMap={EMPTY_STATE_SHADCN_MAP}
      figmaDiff={
        <>
          <li>icon (featured-icon, users-row, folder-icon, illustration…) là nội dung đặt vào EmptyStateMedia; tone=error là Featured icon color error.</li>
          <li>file-type-icon là FileTypeIcon đặt vào EmptyStateMedia. Chưa làm: pattern (lưới, vòng đồng tâm), spot-illustration, folder-icon (chờ bộ ảnh minh hoạ trong code).</li>
          <li>showMedia, showActions: có hay không có phần con tương ứng.</li>
          <li>size xs lấy từ Multi-select state=no-results và Filter dropdown menu state=empty; set Empty state trong Figma chưa có cỡ này.</li>
        </>
      }
    />
  )
}
