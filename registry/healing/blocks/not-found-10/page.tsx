import { NotFoundSplit } from "@/registry/healing/blocks/not-found-10/components/not-found-split"

// Trang 404 (Figma 404 section type split-image-04): đệm trên dưới 64, từ tablet nội dung căn giữa theo chiều dọc, mobile bắt đầu từ trên. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col overflow-hidden bg-primary py-8xl tablet:justify-center print:min-h-0 print:overflow-clip">
      <NotFoundSplit variant="badge" />
    </main>
  )
}
