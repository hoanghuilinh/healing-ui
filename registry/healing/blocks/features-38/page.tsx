import { CreditCardStage } from "@/registry/healing/blocks/features-38/components/credit-card-stage"
import { FeaturesTabsSide } from "@/registry/healing/blocks/features-38/components/features-tabs-side"

// Section tính năng (Figma Features section type tabs-mockup-12), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        media={<CreditCardStage variant="spread" />}
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
