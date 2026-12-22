import { SocialProofCard } from "@/registry/healing/blocks/social-proof-05/components/social-proof-card"

// Section social proof (Figma Social proof section type card); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <SocialProofCard />
      <SocialProofCard theme="brand" aria-label="Social proof, brand" />
    </div>
  )
}
