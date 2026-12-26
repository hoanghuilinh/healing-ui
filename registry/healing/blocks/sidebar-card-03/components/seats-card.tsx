import {
  FeaturedCard,
  FeaturedCardActions,
  FeaturedCardClose,
} from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Link } from "@/registry/healing/ui/link"
import { Progress } from "@/registry/healing/ui/progress"

// Figma .Nav featured card type=progress-circle. Vòng 64 là số đo (role="meter"): số ghế tăng, giảm được. Số tính từ TAKEN, SEATS.
const TAKEN = 8
const SEATS = 10

export function SeatsCard() {
  return (
    <FeaturedCard
      title="Seats almost full"
      description={`${TAKEN} of ${SEATS} seats are taken. Add more to invite people.`}
      media={
        <Progress
          shape="circle"
          size="2xs"
          role="meter"
          value={(TAKEN / SEATS) * 100}
          aria-label="Seats taken"
        />
      }
    >
      <FeaturedCardActions>
        <FeaturedCardClose />
        <Link size="sm" href="#/settings/plan">
          Add seats
        </Link>
      </FeaturedCardActions>
    </FeaturedCard>
  )
}
