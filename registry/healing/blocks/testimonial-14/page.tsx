import { TestimonialGlassCards } from "@/registry/healing/blocks/testimonial-14/components/testimonial-glass-cards"

// Section đánh giá khách hàng (Figma Testimonial section type glassmorphic-cards-01 và 02): dải ảnh cuộn ngang có khung tên kính mờ.
export default function Page() {
  return (
    <div className="flex flex-col">
      <TestimonialGlassCards />
      <TestimonialGlassCards
        panel="full"
        aria-label="Testimonials, full panel"
      />
    </div>
  )
}
