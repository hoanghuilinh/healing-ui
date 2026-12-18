import { TestimonialLogo } from "@/registry/healing/blocks/testimonial-02/components/testimonial-logo"

// Section trích dẫn khách hàng (Figma Testimonial section type simple-centered-02); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialLogo />
      <TestimonialLogo theme="brand" aria-label="Testimonial, brand" />
    </div>
  )
}
