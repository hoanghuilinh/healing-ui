import { FooterLaunchBand } from "@/registry/healing/blocks/footer-14/components/footer-launch-band"

// Chân trang (Figma Footer type large-12), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterLaunchBand aria-label="Site footer" />
      <FooterLaunchBand
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
