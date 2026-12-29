import { NotFoundLinks } from "@/registry/healing/blocks/not-found-02/components/not-found-links"

// Trang 404 có link gợi ý (Figma 404 section type simple-02): desktop đệm trên dưới 96, mobile 64. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-primary py-8xl tablet:py-10xl print:min-h-0">
      <NotFoundLinks />
    </main>
  )
}
