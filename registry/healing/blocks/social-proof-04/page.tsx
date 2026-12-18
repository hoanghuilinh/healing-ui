import { SocialProofDual } from "@/registry/healing/blocks/social-proof-04/components/social-proof-dual"

// Section social proof (Figma Social proof section type full-width-dual); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <SocialProofDual />
      <SocialProofDual theme="brand" aria-label="Social proof, brand" />
    </div>
  )
}
