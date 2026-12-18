import { TestimonialImage } from "@/registry/healing/blocks/testimonial-04/components/testimonial-image"

// Section trích dẫn khách hàng (Figma Testimonial section type simple-left-aligned); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialImage />
      <TestimonialImage theme="brand" aria-label="Testimonial, brand" />
    </div>
  )
}
