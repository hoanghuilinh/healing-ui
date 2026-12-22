import { FaqSplit } from "@/registry/healing/blocks/faq-03/components/faq-split"

// Section hỏi đáp (Figma FAQ section type accordion-03): chữ bên trái, hỏi đáp bên phải; hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqSplit />
      <FaqSplit theme="brand" aria-label="FAQs, brand" />
    </div>
  )
}
