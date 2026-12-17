import { TestimonialSection } from "@/registry/healing/blocks/testimonial-01/components/testimonial-section"

// Section cảm nhận khách hàng (Figma Testimonial section type simple-centered-01), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialSection aria-label="Customer testimonials" />
      <TestimonialSection theme="brand" aria-label="Customer testimonials, brand" />
    </div>
  )
}
