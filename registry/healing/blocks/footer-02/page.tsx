import { FooterSimpleLinks } from "@/registry/healing/blocks/footer-02/components/footer-simple-links"

// Chân trang (Figma Footer type small-01), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterSimpleLinks aria-label="Site footer" />
      <FooterSimpleLinks
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
