import { TestimonialWall } from "@/registry/healing/blocks/testimonial-12/components/testimonial-wall"

// Section đánh giá khách hàng (Figma Testimonial section type social-cards-02); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialWall />
      <TestimonialWall theme="brand" aria-label="Reviews, brand" />
    </div>
  )
}
