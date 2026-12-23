import { NotFoundSection } from "@/registry/healing/blocks/not-found-01/components/not-found-section"

// Trang 404 (Figma 404 section type simple-01): desktop đệm trên dưới 96, mobile 64. Cài vào app/not-found.tsx.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-primary py-8xl tablet:py-10xl">
      <NotFoundSection />
    </main>
  )
}
