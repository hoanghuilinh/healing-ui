import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SkipLink } from "@/registry/healing/ui/skip-link"

export const metadata = docMetadata("/docs/components/skip-link")

const PROPS = [
  ["href", "đích bắt đầu bằng #; bấm thì focus chuyển vào phần tử đó (tự thêm tabindex=-1 nếu cần)", "\"#main\""],
  ["children", "chữ của liên kết", "\"Skip to main content\""],
  ["className, onClick…", "thuộc tính khác của thẻ a", "không có"],
] as const

const CODE = `// app/layout.tsx
import { SkipLink } from "@/components/ui/skip-link"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>
        <SkipLink>Bỏ qua tới nội dung chính</SkipLink>
        <header>…</header>
        <main id="main">{children}</main>
      </body>
    </html>
  )
}`

const COMPARE: readonly ComparisonItem[] = [
  ["skip-link", "đầu mọi trang, cho người dùng bàn phím bỏ qua menu dài; chỉ hiện khi nhận focus."],
  ["link", "liên kết thường, luôn hiện, gạch chân."],
]

export default function SkipLinkPage() {
  return (
    <ComponentDoc
      slug="skip-link"
      status="Stable"
      figmaNodeId="16777-108"
      description={
        <p>
          Liên kết đầu tiên của trang, ẩn cho tới khi người dùng bấm Tab. Hiện ở góc trên trái, bấm thì chuyển thẳng
          tới nội dung chính, bỏ qua thanh điều hướng (WCAG 2.4.1). Trang này cũng có: tải lại trang rồi bấm Tab.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>Thẻ a có href tới vùng chính; đặt trước mọi phần tử bấm được khác.</li>
          <li>Ẩn bằng sr-only (trình đọc vẫn đọc được), hiện khi nhận focus; nằm trên mọi lớp.</li>
          <li>Bấm thì focus thật sự chuyển vào đích (tabindex=-1), lần Tab sau đi tiếp từ nội dung chính.</li>
          <li>Vòng focus-ring khi hiện; chữ text-primary trên bg-primary.</li>
        </>
      }
      comparison={<ComparisonList current="skip-link" items={COMPARE} />}
      examples={
        <Section level={3} id="demo" title="Thử" note="Bấm vào nút dưới rồi Tab: liên kết hiện ở góc trên trái màn hình; Enter thì focus nhảy tới ô đích.">
          <div className="flex flex-col gap-md text-sm text-tertiary">
            <button type="button" className="w-fit rounded-md px-xl py-md inset-ring inset-ring-(--color-border-secondary)">
              Bấm vào đây rồi Tab
            </button>
            <SkipLink href="#skip-demo-target">Bỏ qua tới ô đích</SkipLink>
            <div
              id="skip-demo-target"
              className="rounded-md p-xl inset-ring inset-ring-(--color-border-secondary) focus:shadow-focus-ring focus:outline-none"
            >
              Ô đích: focus chuyển tới đây.
            </div>
          </div>
        </Section>
      }
      api={[{ name: "SkipLink", rows: PROPS }]}
      shadcnDiff={<li>shadcn không có Skip link; Healing có theo Figma (WCAG 2.4.1).</li>}
      figmaDiff={
        <>
          <li>Không có prop state: ẩn hay hiện theo focus thật.</li>
          <li>Bấm tự chuyển focus vào đích (Figma ghi tabindex=-1 trên main; code tự thêm).</li>
        </>
      }
    />
  )
}
