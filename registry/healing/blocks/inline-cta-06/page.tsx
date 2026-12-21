import { InlineCta } from "@/registry/healing/blocks/inline-cta-01/components/inline-cta"

// Khối kêu gọi hành động chèn giữa nội dung (Figma Inline CTA type payment-method).
export default function Page() {
  return (
    <div className="flex justify-center bg-primary px-2xl py-5xl tablet:px-3xl">
      <InlineCta type="payment-method" />
    </div>
  )
}
