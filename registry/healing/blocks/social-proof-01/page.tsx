import { SocialProofSection } from "@/registry/healing/blocks/social-proof-01/components/social-proof-section"

// Dải logo khách hàng (Figma Social proof section type full-width), hai theme: default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <SocialProofSection />
      <SocialProofSection theme="brand" aria-label="Customers, brand" />
    </div>
  )
}
