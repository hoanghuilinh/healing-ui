import { FooterRatings } from "@/registry/healing/blocks/footer-06/components/footer-ratings"

// Chân trang (Figma Footer type large-02), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterRatings aria-label="Site footer" />
      <FooterRatings
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
