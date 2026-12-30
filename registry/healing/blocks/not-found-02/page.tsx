import { NotFoundLinks } from "@/registry/healing/blocks/not-found-02/components/not-found-links"

// Trang 404 có link gợi ý (Figma 404 section type simple-02): từ tablet đệm trên dưới 96 và căn giữa theo chiều dọc, mobile đệm 64, bắt
// đầu từ trên, nút chính lên trên. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-primary py-8xl tablet:justify-center tablet:py-10xl print:min-h-0">
      <NotFoundLinks />
    </main>
  )
}
