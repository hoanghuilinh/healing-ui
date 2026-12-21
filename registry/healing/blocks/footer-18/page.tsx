import { FooterCtaGrid } from "@/registry/healing/blocks/footer-18/components/footer-cta-grid"

// Chân trang (Figma Footer type large-09), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterCtaGrid aria-label="Site footer" />
      <FooterCtaGrid
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
