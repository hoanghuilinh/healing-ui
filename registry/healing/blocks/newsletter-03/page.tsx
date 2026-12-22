import { NewsletterLeft } from "@/registry/healing/blocks/newsletter-03/components/newsletter-left"

// Section mời đăng ký bản tin (Figma Newsletter CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <NewsletterLeft aria-label="Sign up for our newsletter" />
      <NewsletterLeft
        theme="brand"
        aria-label="Sign up for our newsletter, brand"
      />
    </div>
  )
}
