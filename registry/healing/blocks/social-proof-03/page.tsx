import { SocialProofMasked } from "@/registry/healing/blocks/social-proof-03/components/social-proof-masked"

// Section social proof (Figma Social proof section type full-width-masked); hai theme default và brand.
export default function Page() {
  return (
    <div className="flex flex-col">
      <SocialProofMasked />
      <SocialProofMasked theme="brand" aria-label="Social proof, brand" />
    </div>
  )
}
