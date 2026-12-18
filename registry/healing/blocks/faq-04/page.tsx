import { FaqSplitCards } from "@/registry/healing/blocks/faq-04/components/faq-split-cards"

// Section hỏi đáp (Figma FAQ section type accordion-04): chữ bên trái, hỏi đáp dạng thẻ bên phải; hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqSplitCards />
      <FaqSplitCards theme="brand" aria-label="FAQs, brand" />
    </div>
  )
}
