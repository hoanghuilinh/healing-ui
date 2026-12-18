import { SocialProofCards } from "@/registry/healing/blocks/social-proof-02/components/social-proof-cards"

// Section social proof (Figma Social proof section type cards); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <SocialProofCards />
      <SocialProofCards theme="brand" aria-label="Social proof, brand" />
    </div>
  )
}
