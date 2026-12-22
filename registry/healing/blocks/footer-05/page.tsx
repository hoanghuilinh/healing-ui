import { FooterSubscribe } from "@/registry/healing/blocks/footer-05/components/footer-subscribe"

// Chân trang (Figma Footer type small-04), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterSubscribe aria-label="Site footer" />
      <FooterSubscribe theme="brand" aria-label="Site footer, brand" />
    </div>
  )
}
