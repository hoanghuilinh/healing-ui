import { CtaLeft } from "@/registry/healing/blocks/cta-03/components/cta-left"

// Section kêu gọi hành động (Figma CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaLeft aria-label="Start your free trial" />
      <CtaLeft theme="brand" aria-label="Start your free trial, brand" />
    </div>
  )
}
