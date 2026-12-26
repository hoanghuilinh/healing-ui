import {
  FeaturedCard,
  FeaturedCardActions,
  FeaturedCardClose,
} from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import {
  AvatarGroup,
  AvatarGroupAdd,
  AvatarGroupCount,
} from "@/registry/healing/ui/avatar-group"
import { Badge } from "@/registry/healing/ui/badge"
import { Link } from "@/registry/healing/ui/link"

const PEOPLE = ["OR", "PB", "LS", "DW", "CW"]
const TOTAL = 10

type EventCardProps = {
  /** Mời thêm người vào cuộc gọi. */
  onInvite?: () => void
}

// Figma .Nav featured card type=event-cta. Số "+5" và câu mô tả cùng tính từ TOTAL.
export function EventCard({ onInvite }: EventCardProps) {
  const more = TOTAL - PEOPLE.length
  return (
    <FeaturedCard
      outline
      title="Design review"
      aside={
        <Badge type="modern" size="sm" color="success" dot>
          Live
        </Badge>
      }
      description={`Olivia and ${TOTAL - 1} others are in the call right now.`}
      media={
        <AvatarGroup
          size="sm"
          aria-label="People in the call"
          className="mb-xs"
        >
          {PEOPLE.map((initials) => (
            <Avatar key={initials}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount label={`and ${more} more`}>
            +{more}
          </AvatarGroupCount>
          <AvatarGroupAdd accessibleLabel="Invite people" onClick={onInvite} />
        </AvatarGroup>
      }
    >
      <FeaturedCardActions>
        <FeaturedCardClose />
        <Link size="sm" href="#/calendar/design-review">
          Join call
        </Link>
      </FeaturedCardActions>
    </FeaturedCard>
  )
}
