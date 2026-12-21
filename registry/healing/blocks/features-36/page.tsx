import { CreditCardStage } from "@/registry/healing/blocks/features-36/components/credit-card-stage"
import { FeaturesTabsSide } from "@/registry/healing/blocks/features-36/components/features-tabs-side"

// Section tính năng (Figma Features section type tabs-mockup-10), theme default (Figma chỉ có default).
export default function Page() {
  return (
    <div className="flex flex-col">
      <FeaturesTabsSide
        media={<CreditCardStage variant="fan" />}
        aria-label="Overflowing with useful features"
      />
    </div>
  )
}
