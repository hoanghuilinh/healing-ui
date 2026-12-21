import { NewsletterCard } from "@/registry/healing/blocks/newsletter-02/components/newsletter-card"

// Section mời đăng ký bản tin dạng thẻ ngang (Figma Newsletter CTA section type card-horizontal), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <NewsletterCard aria-label="Join 2,000+ subscribers" />
      <NewsletterCard theme="brand" aria-label="Join 2,000+ subscribers, brand" />
    </div>
  )
}
