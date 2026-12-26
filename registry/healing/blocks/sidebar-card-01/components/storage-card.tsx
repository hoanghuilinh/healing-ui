import {
  FeaturedCard,
  FeaturedCardActions,
  FeaturedCardClose,
} from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Link } from "@/registry/healing/ui/link"
import { Meter } from "@/registry/healing/ui/meter"

// Figma .Nav featured card type=progress-bar. Chữ, thanh và số đọc cùng tính từ USED, LIMIT.
const USED = 8
const LIMIT = 10

export function StorageCard() {
  return (
    <FeaturedCard
      title="Storage almost full"
      description={`You have used ${(USED / LIMIT) * 100}% of your ${LIMIT}\u00a0GB plan.`}
    >
      <Meter
        shape="bar"
        labelPosition="none"
        label="Storage used"
        value={USED}
        max={LIMIT}
        valueText={`${USED} GB of ${LIMIT} GB`}
      />
      <FeaturedCardActions>
        <FeaturedCardClose />
        <Link size="sm" href="#/settings/plan">
          Upgrade plan
        </Link>
      </FeaturedCardActions>
    </FeaturedCard>
  )
}
