import { FooterAppRow } from "@/registry/healing/blocks/footer-09/components/footer-app-row"

// Chân trang (Figma Footer type large-07), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterAppRow aria-label="Site footer" />
      <FooterAppRow
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
