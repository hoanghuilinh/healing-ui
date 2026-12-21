import { FooterTrialSplit } from "@/registry/healing/blocks/footer-19/components/footer-trial-split"

// Chân trang (Figma Footer type large-10), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FooterTrialSplit aria-label="Site footer" />
      <FooterTrialSplit
        theme="brand"
        aria-label="Site footer, brand"
        navLabel="Footer, brand"
      />
    </div>
  )
}
