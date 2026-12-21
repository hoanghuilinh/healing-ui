import { FooterTagline } from "@/registry/healing/blocks/footer-16/components/footer-tagline"

// Chân trang (Figma Footer type large-14), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterTagline aria-label="Site footer" />
      <FooterTagline
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
