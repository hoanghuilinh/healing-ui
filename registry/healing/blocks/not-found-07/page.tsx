import { NotFoundSplit } from "@/registry/healing/blocks/not-found-07/components/not-found-split"

// Trang 404 (Figma 404 section type split-image-01): desktop chia đôi cao bằng màn hình, mobile đệm trên dưới 64. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="min-h-svh overflow-hidden bg-primary print:min-h-0">
      <NotFoundSplit variant="icon-search" />
    </main>
  )
}
