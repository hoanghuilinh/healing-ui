import { FooterNewsletterGrid } from "@/registry/healing/blocks/footer-17/components/footer-newsletter-grid"

// Chân trang (Figma Footer type large-05), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterNewsletterGrid aria-label="Site footer" />
      <FooterNewsletterGrid
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
