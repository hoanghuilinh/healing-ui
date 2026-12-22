import { FaqIconListImage } from "@/registry/healing/blocks/faq-08/components/faq-icon-list-image"

// Section hỏi đáp (Figma FAQ section type simple-03); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqIconListImage />
      <FaqIconListImage
        theme="brand"
        aria-label="Frequently asked questions, brand"
      />
    </div>
  )
}
