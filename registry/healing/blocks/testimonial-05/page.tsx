import { TestimonialCard } from "@/registry/healing/blocks/testimonial-05/components/testimonial-card"

// Section trích dẫn khách hàng (Figma Testimonial section type card); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialCard />
      <TestimonialCard theme="brand" aria-label="Testimonial, brand" />
    </div>
  )
}
