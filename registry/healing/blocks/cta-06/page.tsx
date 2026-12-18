import { CtaLogosSplit } from "@/registry/healing/blocks/cta-06/components/cta-logos-split"

// Section kêu gọi hành động (Figma CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaLogosSplit aria-label="Join over 4,000+ startups growing with Healing UI" />
      <CtaLogosSplit
        theme="brand"
        aria-label="Join over 4,000+ startups growing with Healing UI, brand"
      />
    </div>
  )
}
