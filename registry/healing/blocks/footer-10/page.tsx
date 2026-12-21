import { FooterNewsletterRow } from "@/registry/healing/blocks/footer-10/components/footer-newsletter-row"

// Chân trang (Figma Footer type large-08), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterNewsletterRow aria-label="Site footer" />
      <FooterNewsletterRow
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
