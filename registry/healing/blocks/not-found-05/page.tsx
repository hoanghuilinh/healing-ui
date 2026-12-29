import { NotFoundCenter } from "@/registry/healing/blocks/not-found-05/components/not-found-center"

// Trang 404 (Figma 404 section type simple-05): đệm trên dưới 96 (mobile 64), nội dung căn giữa theo chiều dọc. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-center overflow-hidden bg-primary py-8xl tablet:py-10xl print:min-h-0 print:overflow-clip">
      <NotFoundCenter variant="search" />
    </main>
  )
}
