import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SKELETON_SHADCN_MAP } from "@/lib/shadcn-map"
import { Skeleton, SkeletonText } from "@/registry/healing/ui/skeleton"

export const metadata = docMetadata("/docs/components/skeleton")

const SHAPES = ["line", "circle", "square", "pill", "rectangle"] as const
const SIZES = ["sm", "md", "lg"] as const
const TEXT_SIZES = ["xs", "sm", "md", "lg", "xl"] as const

const PROPS = [
  ["shape", "line · circle · square · pill · rectangle", "line"],
  ["size", "sm · md · lg (cỡ đo từ Figma; rộng của line, pill, rectangle ghi đè bằng className)", "sm"],
  ["className", "đổi rộng cho khớp bố cục thật (w-full, w-40)", "không có"],
] as const

const TEXT_PROPS = [
  ["lines", "số dòng; nhiều dòng thì dòng cuối ngắn 60%", "1"],
  ["size", "xs · sm · md · lg · xl theo Text xs đến xl: dòng cao 16 đến 30", "xs"],
  ["className", "rộng mặc định w-full, tối đa 320; đổi theo cột chữ thật", "không có"],
] as const

const CODE = `import { Skeleton, SkeletonText } from "@/components/ui/skeleton"

<div aria-busy="true" aria-label="Đang tải hồ sơ">
  <Skeleton shape="circle" size="md" />
  <SkeletonText lines={2} size="sm" />
</div>`

const COMPARE: readonly ComparisonItem[] = [
  ["skeleton", "giữ chỗ khi đang tải nội dung đã biết bố cục."],
  ["spinner", "chờ chưa biết bố cục hoặc thời gian, trong nút hay khung nhỏ."],
  ["progress", "tiến độ đo được (phần trăm)."],
]

export default function SkeletonPage() {
  return (
    <ComponentDoc
      slug="skeleton"
      status="Stable"
      figmaNodeId="15674-50"
      description={
        <p>
          Khối xám giữ chỗ khi nội dung đang tải, cùng hình và cỡ với thứ sẽ hiện nên bố cục không nhảy. SkeletonText
          giữ chỗ cho đoạn chữ, mỗi dòng cao đúng line-height.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Skeleton và SkeletonText là trang trí: aria-hidden, trình đọc bỏ qua.</li>
          <li>Vùng chứa đặt aria-busy=&quot;true&quot; khi đang tải và tên (aria-label) nói thứ đang tải; tải xong bỏ aria-busy.</li>
          <li>Nhấp nháy 2 giây một nhịp (dưới 3 lần mỗi giây). Người dùng bật giảm chuyển động thì khối đứng yên.</li>
        </>
      }
      comparison={<ComparisonList current="skeleton" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="shape" title="Shape" note="line cho dòng chữ lẻ; circle cho avatar tròn, icon; square cho avatar rounded, Featured icon; pill cho Button, Badge; rectangle cho ảnh, biểu đồ.">
            <div className="flex flex-wrap items-center gap-3xl">
              {SHAPES.map((s) => (
                <div key={s} className="flex flex-col items-start gap-md">
                  <Skeleton shape={s} size="md" />
                  <span className="font-mono text-xs text-tertiary">{s}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="circle, square 24, 40, 56 khớp Avatar sm, lg, 2xl; pill khớp Badge md, Button md, Button xl.">
            <div className="flex flex-col gap-2xl">
              {(["line", "circle", "square", "pill"] as const).map((s) => (
                <div key={s} className="flex flex-wrap items-center gap-2xl">
                  {SIZES.map((z) => (
                    <Skeleton key={z} shape={s} size={z} />
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="text" title="Skeleton text" note="Chọn size đúng text style của chữ sẽ hiện; nhiều dòng thì dòng cuối ngắn như đoạn văn thật.">
            <div className="flex flex-col gap-2xl">
              {TEXT_SIZES.map((z) => (
                <div key={z} className="flex flex-col gap-xs">
                  <span className="font-mono text-xs text-tertiary">{z}</span>
                  <SkeletonText size={z} lines={2} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="patterns" title="Mẫu ghép sẵn" note="Theo Figma Skeleton pattern (Blocks): card, list-item (List item hai dòng có avatar), table-row (Table cell avatar md), profile, accordion-item. Cùng gap, đệm với component thật để bố cục không nhảy khi tải xong.">
            <div data-slot="skeleton-patterns" className="flex flex-col gap-3xl">
              <div className="flex flex-wrap items-start gap-3xl">
                <div aria-busy="true" aria-label="Đang tải thẻ" role="group" data-pattern="card" className="flex w-80 flex-col gap-lg rounded-xl border border-secondary p-xl">
                  <Skeleton shape="rectangle" size="md" className="w-full" />
                  <SkeletonText size="lg" className="w-50" />
                  <SkeletonText size="sm" lines={2} className="max-w-[none]" />
                </div>
                <div aria-busy="true" aria-label="Đang tải hồ sơ" role="group" data-pattern="profile" className="flex w-80 flex-col items-center gap-lg rounded-xl border border-secondary p-xl">
                  <Skeleton shape="circle" size="lg" />
                  <SkeletonText size="lg" className="w-40" />
                  <SkeletonText size="sm" className="w-55" />
                  <div className="flex gap-md">
                    <Skeleton shape="pill" size="md" className="w-30" />
                    <Skeleton shape="pill" size="md" className="w-30" />
                  </div>
                </div>
              </div>
              <div aria-busy="true" aria-label="Đang tải danh sách" role="group" data-pattern="list-item" className="flex w-100 max-w-full items-center gap-lg px-lg py-md">
                <Skeleton shape="circle" size="md" />
                <div className="flex min-w-0 flex-1 flex-col gap-xxs">
                  <SkeletonText size="md" className="w-45" />
                  <SkeletonText size="sm" className="w-60" />
                </div>
              </div>
              <div className="max-w-full overflow-x-auto">
                <div aria-busy="true" aria-label="Đang tải bảng" role="group" data-pattern="table-row" className="flex w-180 items-center gap-3xl p-2xl shadow-[inset_0_-1px_0_var(--color-border-secondary)] forced-colors:border-b">
                  <div className="flex w-48 items-center gap-xl">
                    <Skeleton shape="circle" size="md" />
                    <div className="flex w-35 flex-col">
                      <SkeletonText size="sm" />
                      <SkeletonText size="sm" className="w-25" />
                    </div>
                  </div>
                  <SkeletonText size="sm" className="w-30" />
                  <SkeletonText size="sm" className="w-25" />
                  <SkeletonText size="sm" className="w-20" />
                </div>
              </div>
              <div aria-busy="true" aria-label="Đang tải mục" role="group" data-pattern="accordion-item" className="w-160 max-w-full border-b border-secondary py-xl">
                <SkeletonText size="md" className="w-60" />
              </div>
            </div>
          </Section>

          <Section level={3} id="card" title="Ghép thành thẻ" note="Vùng chứa có aria-busy và tên; các khối bên trong aria-hidden.">
            <div
              aria-busy="true"
              aria-label="Đang tải bài viết"
              role="group"
              className="flex max-w-90 flex-col gap-xl rounded-xl border border-secondary p-2xl"
            >
              <Skeleton shape="rectangle" size="md" className="w-full" />
              <div className="flex items-center gap-lg">
                <Skeleton shape="circle" size="md" />
                <SkeletonText size="sm" lines={2} />
              </div>
              <Skeleton shape="pill" size="md" />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Skeleton", rows: PROPS },
        { name: "SkeletonText", rows: TEXT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Có shape và size theo Figma; shadcn chỉ có một khối rounded-md, cỡ đặt bằng className.</li>
          <li>Có SkeletonText (nhiều dòng, dòng cao đúng line-height); shadcn ghép tay nhiều Skeleton.</li>
          <li>aria-hidden sẵn và dừng nhấp nháy khi giảm chuyển động.</li>
        </>
      }
      shadcnMap={SKELETON_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Skeleton text là phần con SkeletonText cùng file; lines nhận mọi số (Figma 1 đến 4).</li>
          <li>Skeleton pattern (thẻ, danh sách ghép sẵn) không thành component: tự ghép từ Skeleton.</li>
          <li>Rộng mẫu của line, pill, rectangle là mặc định; bố cục thật ghi đè bằng className.</li>
        </>
      }
    />
  )
}
