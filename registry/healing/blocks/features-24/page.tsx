import { FeaturesCreditCards } from "@/registry/healing/blocks/features-24/components/features-credit-cards"

// Section tính năng (Figma Features section type icons-and-mockup-07), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesCreditCards
        variant="stack"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
