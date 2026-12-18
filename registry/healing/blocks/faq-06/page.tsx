import { FaqIconGridCentered } from "@/registry/healing/blocks/faq-06/components/faq-icon-grid-centered"

// Section hỏi đáp (Figma FAQ section type simple-01); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <FaqIconGridCentered />
      <FaqIconGridCentered
        theme="brand"
        aria-label="Frequently asked questions, brand"
      />
    </div>
  )
}
