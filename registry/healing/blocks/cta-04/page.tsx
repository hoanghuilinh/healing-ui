import { CtaCardCentered } from "@/registry/healing/blocks/cta-04/components/cta-card-centered"

// Section kêu gọi hành động (Figma CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaCardCentered aria-label="Start your 30-day free trial" />
      <CtaCardCentered
        theme="brand"
        aria-label="Start your 30-day free trial, brand"
      />
    </div>
  )
}
