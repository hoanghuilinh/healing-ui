import { CtaSection } from "@/registry/healing/blocks/cta-01/components/cta-section"

// Section kêu gọi hành động chữ giữa (Figma CTA section type simple-centered), hai theme: default và brand. Đặt cuối trang
// giới thiệu, trước footer.
export default function Page() {
  return (
    <div className="flex flex-col">
      <CtaSection aria-label="Start your free trial" />
      <CtaSection theme="brand" aria-label="Start your free trial, brand" />
    </div>
  )
}
