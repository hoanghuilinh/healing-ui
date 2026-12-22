import { TestimonialLogos } from "@/registry/healing/blocks/testimonial-03/components/testimonial-logos"

// Section trích dẫn khách hàng (Figma Testimonial section type simple-centered-03); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialLogos />
      <TestimonialLogos theme="brand" aria-label="Testimonial, brand" />
    </div>
  )
}
