import Link from "next/link"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { DirectionDemo } from "@/components/DirectionDemos"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { DIRECTION_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/direction-provider")

const PROPS = [
  [
    "direction",
    "ltr · rtl: hướng chữ báo cho component Base UI bên trong",
    '"ltr"',
  ],
  ["dir", "tên khác của direction (cách viết shadcn)", ""],
  ["children", "vùng dùng hướng này", ""],
] as const

const HOOK = [
  ["useDirection()", 'đọc hướng hiện tại: "ltr" hoặc "rtl"', ""],
] as const

const CODE = `// app/layout.tsx
import { DirectionProvider } from "@/components/ui/direction"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <DirectionProvider direction="rtl">{children}</DirectionProvider>
      </body>
    </html>
  )
}`

const COMPOSITION = `DirectionProvider (direction)
└── component Base UI bên trong (Slider, Tabs, Menu, Popover...)
    └── useDirection() đọc hướng`

const COMPARE: readonly ComparisonItem[] = [
  [
    "direction-provider",
    "báo hướng chữ cho phím mũi tên, thao tác kéo và khung nổi; bố cục của trang theo thuộc tính dir của HTML.",
  ],
  [
    "tabs",
    "một component dùng hướng chữ: trong vùng rtl, hàng tab xếp từ phải, mũi tên trái sang tab kế tiếp.",
  ],
]

export default function DirectionProviderPage() {
  return (
    <ComponentDoc
      slug="direction-provider"
      status="Stable"
      description={
        <p>
          Báo hướng chữ (trái sang phải hoặc phải sang trái) cho mọi component
          bên trong, để phím mũi tên, thao tác kéo và khung nổi đúng với tiếng Ả
          Rập, Do Thái. Bố cục của trang theo thuộc tính dir của HTML: đặt cả
          hai cùng giá trị. Cách làm cho cả ứng dụng, font và phần nào đổi chiều
          ở trang{" "}
          <Link
            href="/docs/rtl"
            className="text-brand-secondary underline underline-offset-2"
          >
            Right to left
          </Link>
          . Không có hình Figma.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Luôn đặt dir trên HTML (thẻ html hoặc thẻ bọc): trình đọc màn hình
            và trình duyệt dựa vào dir, không dựa vào provider.
          </li>
          <li>
            Với rtl, mũi tên phải đi về mục trước (Tabs), giảm giá trị (Slider
            ngang): đúng như người dùng rtl mong đợi.
          </li>
          <li>
            Menu, Popover, Dialog, Drawer nằm ở cuối thẻ body, ngoài vùng có
            dir: chúng tự nhận chiều của provider gần nhất, không phải truyền
            thêm.
          </li>
        </>
      }
      comparison={
        <ComparisonList current="direction-provider" items={COMPARE} />
      }
      examples={
        <Section
          level={3}
          id="rtl"
          title="Phải sang trái"
          note="Tab và Slider trong vùng dir=rtl: hàng tab xếp từ phải, thanh trượt đầy từ phải; bấm nút để đổi hướng."
        >
          <DirectionDemo />
        </Section>
      }
      api={[
        { name: "DirectionProvider", rows: PROPS },
        { name: "useDirection", rows: HOOK },
      ]}
      shadcnMap={DIRECTION_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            Nhận cả direction (tên của Base UI) và dir (tên shadcn), mặc định
            ltr.
          </li>
          <li>
            Khung nổi tự nhận chiều của provider gần nhất. Tài liệu của shadcn
            nhắc truyền dir cho từng khung nổi.
          </li>
        </>
      }
    />
  )
}
