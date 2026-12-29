import { NotFoundSplit } from "@/registry/healing/blocks/not-found-10/components/not-found-split"

// Trang 404 (Figma 404 section type split-image-04): đệm trên dưới 64, nội dung căn giữa theo chiều dọc. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-center overflow-hidden bg-primary py-8xl print:min-h-0 print:overflow-clip">
      <NotFoundSplit variant="badge" />
    </main>
  )
}
