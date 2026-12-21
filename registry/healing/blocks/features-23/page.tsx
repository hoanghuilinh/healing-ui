import { FeaturesCreditCards } from "@/registry/healing/blocks/features-23/components/features-credit-cards"

// Section tính năng (Figma Features section type icons-and-mockup-06), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesCreditCards
        variant="fan"
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
