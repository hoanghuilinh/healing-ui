import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { SCROLL_AREA_SHADCN_MAP } from "@/lib/shadcn-map"
import { ScrollArea, type ScrollAreaSize } from "@/registry/healing/ui/scroll-area"
import { Separator } from "@/registry/healing/ui/separator"

export const metadata: Metadata = { title: "Scroll area" }

const VERSIONS = Array.from({ length: 40 }, (_, i) => `v1.${40 - i}.0`)
const SIZES: readonly ScrollAreaSize[] = ["sm", "md", "lg"]
const CITIES = ["Hà Nội", "Huế", "Đà Nẵng", "Hội An", "Đà Lạt", "Nha Trang", "TP Hồ Chí Minh", "Cần Thơ", "Hạ Long", "Sa Pa"]

const PROPS = [
  ["size", "sm · md · lg: rãnh dày 12, 16, 20 px", "sm"],
  ["variant", "default (rãnh bg-primary) · lighter (rãnh bg-secondary)", "default"],
  ["orientation", "vertical · horizontal · both: hướng có thanh cuộn", "vertical"],
  ["aria-label", "tên vùng cuộn (role region) khi nội dung không tự nói rõ", ""],
  ["className", "đặt chiều cao, rộng của vùng cuộn (h-72, w-full...)", ""],
] as const

const CODE = `import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-72 w-48 rounded-md border border-secondary" aria-label="Các phiên bản">
  <div className="p-xl">…</div>
</ScrollArea>`

const COMPOSITION = `ScrollArea (Base UI ScrollArea.Root; size, variant, orientation)
├── viewport (tabindex 0 khi tràn, cuộn bằng phím)
│   └── children
├── ScrollBar vertical (rãnh + thanh kéo)
└── ScrollBar horizontal`

const COMPARE: readonly ComparisonItem[] = [
  ["scroll-area", "vùng cuộn nhỏ trong trang (danh sách trong Popover, bảng thông số) cần thanh cuộn cùng kiểu trên mọi hệ điều hành."],
  ["drawer", "nội dung dài trong tấm trượt: thân Drawer tự cuộn."],
  ["tabs", "nhiều tab tràn ngang: TabsList tự cuộn."],
]

export default function ScrollAreaPage() {
  return (
    <ComponentDoc
      slug="scroll-area"
      status="Aligned"
      figmaNodeId="13845-91743"
      description={
        <p>
          Vùng cuộn có thanh cuộn tự vẽ, giống nhau trên mọi hệ điều hành: danh sách dài trong khung cố định, dải ảnh cuộn ngang. Vẫn
          cuộn bằng chuột, chạm và bàn phím như thanh cuộn của trình duyệt.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khi nội dung tràn, vùng cuộn nhận focus (tabindex 0): mũi tên, Page Up, Page Down, Home, End cuộn nội dung. Vòng focus focus-ring.</li>
          <li>Đặt aria-label khi vùng cuộn là một khối riêng (&quot;Các phiên bản&quot;): trình đọc báo region có tên.</li>
          <li>Thanh kéo utility-neutral-500 trên rãnh đạt tương phản 3:1 (WCAG 1.4.11); Figma đang vẽ border-secondary chưa đạt (FB-70).</li>
          <li>Chỉ dùng khi cần thanh cuộn cùng kiểu; trang dài thì để trình duyệt cuộn cả trang.</li>
        </>
      }
      comparison={<ComparisonList current="scroll-area" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="vertical" title="Cuộn dọc" note="Khung cao 288 px; rãnh 12 px viền trái border-secondary, thanh kéo 4 px.">
            <ScrollArea className="h-72 w-48 rounded-md border border-secondary" aria-label="Các phiên bản">
              <div className="p-xl">
                <p className="mb-xl text-sm font-medium text-primary">Phiên bản</p>
                {VERSIONS.map((v, i) => (
                  <div key={v}>
                    {i > 0 ? <Separator className="my-md" /> : null}
                    <p className="text-sm text-secondary">{v}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Section>

          <Section level={3} id="horizontal" title="Cuộn ngang" note="orientation horizontal: dải thẻ cuộn ngang, rãnh nằm dưới.">
            <ScrollArea orientation="horizontal" className="w-full max-w-120 rounded-md border border-secondary" aria-label="Điểm đến">
              <div className="flex w-max gap-xl p-xl">
                {CITIES.map((c) => (
                  <div key={c} className="flex h-24 w-36 shrink-0 items-end rounded-md bg-secondary p-md text-sm font-medium text-primary">
                    {c}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Section>

          <Section level={3} id="size" title="Size và variant" note="sm, md, lg: rãnh 12, 16, 20 px. lighter: rãnh bg-secondary (hàng dưới).">
            <div className="flex flex-col gap-xl">
              {(["default", "lighter"] as const).map((variant) => (
                <div key={variant} className="flex flex-wrap gap-xl">
                  {SIZES.map((size) => (
                    <ScrollArea
                      key={size}
                      size={size}
                      variant={variant}
                      className="h-40 w-40 rounded-md border border-secondary"
                      aria-label={`Ví dụ ${variant} cỡ ${size}`}
                    >
                      <div className="flex flex-col gap-md p-xl text-sm text-secondary">
                        {VERSIONS.slice(0, 14).map((v) => (
                          <p key={v}>{v}</p>
                        ))}
                      </div>
                    </ScrollArea>
                  ))}
                </div>
              ))}
            </div>
          </Section>
        </>
      }
      api={[{ name: "ScrollArea", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Thêm size (rãnh 12, 16, 20 px), variant (nền rãnh), orientation (thanh dọc, ngang hay cả hai) theo Figma; shadcn chỉ có rãnh 10 px trong suốt.</li>
          <li>Thanh kéo đạt 3:1 (utility-neutral-500); shadcn dùng màu viền (bg-border) chưa đạt.</li>
          <li>Vùng cuộn chừa chỗ cho rãnh để nội dung không bị đè.</li>
        </>
      }
      shadcnMap={SCROLL_AREA_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma chỉ có thanh cuộn (set Scroll area là rãnh); code là vùng cuộn như shadcn, Base UI, thanh cuộn là phần con.</li>
          <li>style (default, lighter) là variant vì style trùng thuộc tính HTML.</li>
          <li>Thanh kéo utility-neutral-500 thay cho border-secondary, border-primary của Figma (FB-70).</li>
        </>
      }
    />
  )
}
