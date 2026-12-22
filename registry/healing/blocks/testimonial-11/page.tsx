import { TestimonialLogoCards } from "@/registry/healing/blocks/testimonial-11/components/testimonial-logo-cards"

// Section đánh giá khách hàng (Figma Testimonial section type social-cards-01); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialLogoCards />
      <TestimonialLogoCards theme="brand" aria-label="Reviews, brand" />
    </div>
  )
}
