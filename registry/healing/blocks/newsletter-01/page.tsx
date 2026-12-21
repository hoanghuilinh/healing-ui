import { NewsletterSection } from "@/registry/healing/blocks/newsletter-01/components/newsletter-section"

// Section mời đăng ký bản tin chữ giữa (Figma Newsletter CTA section type simple-centered), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <NewsletterSection aria-label="Sign up for our newsletter" />
      <NewsletterSection theme="brand" aria-label="Sign up for our newsletter, brand" />
    </div>
  )
}
