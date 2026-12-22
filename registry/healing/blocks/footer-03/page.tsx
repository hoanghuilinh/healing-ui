import { FooterMinimal } from "@/registry/healing/blocks/footer-03/components/footer-minimal"

// Chân trang (Figma Footer type small-02), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterMinimal aria-label="Site footer" />
      <FooterMinimal theme="brand" aria-label="Site footer, brand" />
    </div>
  )
}
