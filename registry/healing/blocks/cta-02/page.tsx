import { CtaCard } from "@/registry/healing/blocks/cta-02/components/cta-card"

// Section kêu gọi hành động dạng thẻ ngang (Figma CTA section type card-horizontal), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaCard aria-label="Start your 30-day free trial" />
      <CtaCard theme="brand" aria-label="Start your 30-day free trial, brand" />
    </div>
  )
}
