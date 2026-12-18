import { CtaLogos } from "@/registry/healing/blocks/cta-05/components/cta-logos"

// Section kêu gọi hành động (Figma CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaLogos aria-label="Start your free trial" />
      <CtaLogos theme="brand" aria-label="Start your free trial, brand" />
    </div>
  )
}
