import { FooterAppLinks } from "@/registry/healing/blocks/footer-07/components/footer-app-links"

// Chân trang (Figma Footer type large-03), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterAppLinks aria-label="Site footer" />
      <FooterAppLinks
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
