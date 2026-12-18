import { NewsletterCardCentered } from "@/registry/healing/blocks/newsletter-04/components/newsletter-card-centered"

// Section mời đăng ký bản tin (Figma Newsletter CTA section), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <NewsletterCardCentered aria-label="Still thinking about it?" />
      <NewsletterCardCentered
        theme="brand"
        aria-label="Still thinking about it?, brand"
      />
    </div>
  )
}
