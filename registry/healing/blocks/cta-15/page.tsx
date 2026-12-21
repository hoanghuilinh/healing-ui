import { CtaAbstractImages } from "@/registry/healing/blocks/cta-15/components/cta-abstract-images"

// Section kêu gọi hành động kèm cụm ảnh (Figma CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaAbstractImages aria-label="No long-term contracts. No catches." />
      <CtaAbstractImages
        theme="brand"
        aria-label="No long-term contracts. No catches., brand"
      />
    </div>
  )
}
