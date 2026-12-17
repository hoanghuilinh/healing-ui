import { FaqSection } from "@/registry/healing/blocks/faq-01/components/faq-section"

// Section hỏi đáp (Figma FAQ section type accordion-01), hai theme: default và brand. Mục đầu mở sẵn; cuối có thẻ liên hệ.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqSection />
      <FaqSection theme="brand" aria-label="Frequently asked questions, brand" />
    </div>
  )
}
