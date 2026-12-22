import { FaqCards } from "@/registry/healing/blocks/faq-02/components/faq-cards"

// Section hỏi đáp (Figma FAQ section type accordion-02): mỗi mục là thẻ, mục đang mở có nền; hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqCards />
      <FaqCards theme="brand" aria-label="Frequently asked questions, brand" />
    </div>
  )
}
