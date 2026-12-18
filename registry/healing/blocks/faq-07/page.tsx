import { FaqIconGrid } from "@/registry/healing/blocks/faq-07/components/faq-icon-grid"

// Section hỏi đáp (Figma FAQ section type simple-02); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqIconGrid />
      <FaqIconGrid theme="brand" aria-label="FAQs, brand" />
    </div>
  )
}
