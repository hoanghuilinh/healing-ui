import { FeaturesCreditCards } from "@/registry/healing/blocks/features-25/components/features-credit-cards-features-25"

// Section tính năng (Figma Features section type icons-and-mockup-08), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesCreditCards
        variant="spread"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
