import { TestimonialMasonry } from "@/registry/healing/blocks/testimonial-13/components/testimonial-masonry"

// Section đánh giá khách hàng (Figma Testimonial section type social-cards-03); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialMasonry />
      <TestimonialMasonry theme="brand" aria-label="Reviews, brand" />
    </div>
  )
}
