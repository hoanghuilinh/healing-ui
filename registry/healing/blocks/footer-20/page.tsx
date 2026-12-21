import { FooterCtaApp } from "@/registry/healing/blocks/footer-20/components/footer-cta-app"

// Chân trang (Figma Footer type large-11), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterCtaApp aria-label="Site footer" />
      <FooterCtaApp
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
