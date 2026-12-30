import { NotFoundSection } from "@/registry/healing/blocks/not-found-01/components/not-found-section"

// Trang 404 (Figma 404 section type simple-01): từ tablet đệm trên dưới 96 và căn giữa theo chiều dọc, mobile đệm 64, bắt
// đầu từ trên, nút chính lên trên. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-primary py-8xl tablet:justify-center tablet:py-10xl print:min-h-0">
      <NotFoundSection />
    </main>
  )
}
