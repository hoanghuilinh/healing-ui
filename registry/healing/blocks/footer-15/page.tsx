import { FooterCta } from "@/registry/healing/blocks/footer-15/components/footer-cta"

// Chân trang (Figma Footer type large-13), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterCta aria-label="Site footer" />
      <FooterCta theme="brand" aria-label="Site footer, brand" />
    </div>
  )
}
