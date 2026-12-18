import { FaqGrid } from "@/registry/healing/blocks/faq-05/components/faq-grid"

// Section hỏi đáp (Figma FAQ section type simple-04); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqGrid />
      <FaqGrid theme="brand" aria-label="FAQs, brand" />
    </div>
  )
}
