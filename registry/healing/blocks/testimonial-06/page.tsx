import { TestimonialCardVideo } from "@/registry/healing/blocks/testimonial-06/components/testimonial-card-video"

// Section trích dẫn khách hàng (Figma Testimonial section type card-split-image); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialCardVideo />
      <TestimonialCardVideo theme="brand" aria-label="Testimonial, brand" />
    </div>
  )
}
