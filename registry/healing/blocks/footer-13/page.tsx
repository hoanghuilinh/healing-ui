import { FooterNewsletterBand } from "@/registry/healing/blocks/footer-13/components/footer-newsletter-band"

// Chân trang (Figma Footer type large-06), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterNewsletterBand aria-label="Site footer" />
      <FooterNewsletterBand
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
