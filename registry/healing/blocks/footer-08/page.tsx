import { FooterNewsletterColumns } from "@/registry/healing/blocks/footer-08/components/footer-newsletter-columns"

// Chân trang (Figma Footer type large-04), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterNewsletterColumns aria-label="Site footer" />
      <FooterNewsletterColumns
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
