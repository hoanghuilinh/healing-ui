import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Button } from "@/registry/healing/ui/button"
import { Meter } from "@/registry/healing/ui/meter"

const TRIAL_DAYS = 30
const DAYS_USED = 6

// Figma .Nav featured card type=free-trial-cta. Chữ và thanh cùng tính từ DAYS_USED, TRIAL_DAYS.
export function TrialCard() {
  return (
    <FeaturedCard
      outline
      dismissible={false}
      title="Free trial"
      aside={
        <span className="ms-auto text-quaternary">
          {TRIAL_DAYS - DAYS_USED} days left
        </span>
      }
    >
      <Meter
        shape="bar"
        labelPosition="none"
        label="Trial used"
        value={DAYS_USED}
        max={TRIAL_DAYS}
        valueText={`${DAYS_USED} of ${TRIAL_DAYS} days`}
        className="-mt-xs"
      />
      <Button
        size="sm"
        hierarchy="secondary"
        render={<a href="#/settings/plan" />}
        className="w-full"
      >
        Choose a plan
      </Button>
    </FeaturedCard>
  )
}
