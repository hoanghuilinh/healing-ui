import type { Metadata } from "next"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { DirectionDemo } from "@/components/DirectionDemos"
import { Section } from "@/components/DocSection"
import { DIRECTION_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata: Metadata = { title: "Direction provider" }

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
    "báo hướng chữ cho hành vi (phím mũi tên, phía mở của lớp nổi); không đổi bố cục.",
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
          bên trong, để phím mũi tên và phía mở của lớp nổi đúng với tiếng Ả
          Rập, Do Thái. Bố cục vẫn theo thuộc tính dir của HTML: đặt cả hai cùng
          giá trị. Không có hình Figma.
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
        <li>
          Nhận cả direction (tên của Base UI) và dir (tên shadcn), mặc định ltr.
        </li>
      }
    />
  )
}
