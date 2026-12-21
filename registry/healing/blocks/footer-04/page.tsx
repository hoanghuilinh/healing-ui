import { FooterSocialRow } from "@/registry/healing/blocks/footer-04/components/footer-social-row"

// Chân trang (Figma Footer type small-03), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterSocialRow aria-label="Site footer" />
      <FooterSocialRow theme="brand" aria-label="Site footer, brand" />
    </div>
  )
}
