import BulletListIcon from "@healing-icons/react/outline/bullet-list"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import Grid2Icon from "@healing-icons/react/outline/grid-2"
import PlusIcon from "@healing-icons/react/outline/plus"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SEPARATOR_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Separator } from "@/registry/healing/ui/separator"

export const metadata = docMetadata("/docs/components/separator")

const TONES = ["default", "subtle", "strong", "brand"] as const

const PROPS = [
  ["orientation", "horizontal · vertical: ngang rộng hết khung, dọc cao theo hàng", "horizontal"],
  ["tone", "default (border-secondary) · subtle · strong · brand", "default"],
  ["decorative", 'boolean: đường chỉ trang trí, role="none" (không dùng khi có children)', "false"],
  ["children", "ReactNode: chữ, tiêu đề, nút ở giữa (chỉ hướng ngang)", "không có"],
  ["variant", "line · band: khi có children, hai đường hai bên hoặc dải nền bg-secondary", "line"],
  ["align", "center · start: khi có children, nội dung ở giữa hoặc đầu hàng", "center"],
] as const

const CODE = `import { Separator } from "@/components/ui/separator"

<Separator />
<Separator orientation="vertical" decorative />
<Separator>Or</Separator>`

const COMPARE: readonly ComparisonItem[] = [
  ["separator", "đường kẻ ngăn hai nhóm nội dung; có chữ hoặc nút ở giữa thì truyền children."],
  ["tabs", "vạch giữa các nhóm tab thuộc Tabs, không dùng Separator."],
  ["resizable", "đường kéo đổi kích thước hai vùng là tay nắm của Resizable."],
  ["toolbar", "Toolbar dùng Separator dọc để ngăn nhóm công cụ."],
]

function Block({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-secondary">{children}</p>
}

export default function SeparatorPage() {
  return (
    <ComponentDoc
      slug="separator"
      status="Stable"
      figmaNodeId="19170-207"
      description={
        <p>
          Đường kẻ ngăn các nhóm nội dung. Có children thì thành đường có chữ, tiêu đề hoặc nút ở giữa (Divider
          trong Figma).
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Đường trơn: role=&quot;separator&quot; (Base UI), bản dọc có aria-orientation=&quot;vertical&quot;. Không nhận focus.</li>
          <li>Đường chỉ để trang trí (không ngăn hai nhóm có nghĩa): decorative, thành role=&quot;none&quot;, trình đọc bỏ qua.</li>
          <li>
            Có children: khung ngoài là div thường, hai đường aria-hidden; chữ đọc bình thường, nút Tab tới được.
            Tiêu đề nhóm dùng thẻ heading đúng cấp.
          </li>
          <li>Đường kẻ không mang thông tin nên không cần 3:1; đừng dùng đường kẻ làm cách duy nhất để nhóm nội dung.</li>
        </>
      }
      comparison={<ComparisonList current="separator" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="orientation" title="Orientation" note="Ngang rộng hết khung; dọc cao theo hàng. Khoảng cách lấy từ gap của khung cha. Vạch giữa các link là decorative (chỉ trang trí).">
            <div className="flex max-w-96 flex-col gap-lg">
              <Block>Tài khoản</Block>
              <Separator />
              <Block>Thông báo</Block>
              <div className="flex h-5 items-center gap-lg text-sm text-secondary">
                <span>Blog</span>
                <Separator orientation="vertical" decorative />
                <span>Docs</span>
                <Separator orientation="vertical" decorative />
                <span>Source</span>
              </div>
            </div>
          </Section>

          <Section level={3} id="tone" title="Tone" note="default cho mọi đường phân khối; subtle trong danh sách dày, thẻ; strong khi cần nhấn (dưới dòng tổng); brand cho điểm nhấn thương hiệu.">
            <div className="flex max-w-96 flex-col gap-xl">
              {TONES.map((t) => (
                <div key={t} className="flex flex-col gap-sm">
                  <span className="font-mono text-xs text-tertiary">{t}</span>
                  <Separator tone={t} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="text" title="Có chữ" note="Chuỗi chữ lấy kiểu Text sm Medium text-tertiary; tiêu đề nhóm truyền thẻ heading (Text md Semibold).">
            <div className="flex max-w-(--width-xl) flex-col gap-3xl">
              <Separator>Or</Separator>
              <Separator>
                <h4 className="text-md font-semibold text-primary">Workspace</h4>
              </Separator>
              <Separator align="start">
                <h4 className="text-md font-semibold text-primary">Billing</h4>
              </Separator>
            </div>
          </Section>

          <Section level={3} id="action" title="Có nút" note="Nút ở giữa theo a11y của Button, Icon button (Icon button cần accessibleLabel).">
            <div className="flex max-w-(--width-xl) flex-col gap-3xl">
              <Separator>
                <Button size="sm" hierarchy="secondary" iconTrailing={<ChevronDownIcon />}>
                  Show more
                </Button>
              </Separator>
              <Separator>
                <IconButton size="sm" hierarchy="secondary" icon={<PlusIcon />} accessibleLabel="Add section" />
              </Separator>
              <Separator>
                <IconButton size="sm" hierarchy="secondary" icon={<Grid2Icon />} accessibleLabel="Grid view" />
                <IconButton size="sm" hierarchy="secondary" icon={<BulletListIcon className="rtl:-scale-x-100" />} accessibleLabel="List view" />
              </Separator>
            </div>
          </Section>

          <Section level={3} id="band" title="Band" note="variant=&quot;band&quot;: dải nền bg-secondary bo radius-md; align=&quot;start&quot; cho dải nhãn sát mép khung (solid-text-divider).">
            <div className="flex max-w-(--width-xl) flex-col gap-3xl">
              <Separator variant="band">Today</Separator>
              <Separator variant="band" align="start">
                Recent
              </Separator>
            </div>
          </Section>
        </>
      }
      api={[{ name: "Separator", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>Có prop tone (4 màu theo Figma); shadcn một màu bg-border.</li>
          <li>Có prop decorative (role none) như bản Radix; bản Base UI của shadcn luôn là role separator.</li>
          <li>Có children cho đường có chữ, nút ở giữa (thay FieldSeparator của shadcn); variant band cho dải nền.</li>
        </>
      }
      shadcnMap={SEPARATOR_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Divider (set riêng trong Figma) là Separator có children.</li>
          <li>Không có prop type của Divider: children quyết định (chữ, tiêu đề, Button, Icon button, Button group, Segmented control).</li>
          <li>Không có style dual-line: ghép bằng hai Separator quanh nội dung. background-fill là variant=&quot;band&quot;; solid-text-divider là band với align=&quot;start&quot;.</li>
          <li>Cỡ mẫu Figma (rộng 320, cao 20) không thành code: ngang w-full, dọc self-stretch.</li>
        </>
      }
    />
  )
}
