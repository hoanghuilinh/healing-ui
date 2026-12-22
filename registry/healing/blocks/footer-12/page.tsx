import { FooterCenteredSubscribe } from "@/registry/healing/blocks/footer-12/components/footer-centered-subscribe"

// Chân trang (Figma Footer type large-16), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterCenteredSubscribe aria-label="Site footer" />
      <FooterCenteredSubscribe
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
