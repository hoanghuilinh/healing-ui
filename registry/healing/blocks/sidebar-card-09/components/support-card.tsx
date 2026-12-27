import MsgsIcon from "@healing-icons/react/outline/msgs"

import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"

type SupportCardProps = {
  /** Mở khung chat. */
  onStart?: () => void
}

// Figma .Nav featured card type=support-cta.
export function SupportCard({ onStart }: SupportCardProps) {
  return (
    <FeaturedCard
      outline
      title="Talk to support"
      description="Replies in about 5 minutes."
      media={
        <Badge type="modern" size="sm" color="success" dot className="w-fit">
          Online
        </Badge>
      }
    >
      <Button
        size="sm"
        hierarchy="secondary"
        iconLeading={<MsgsIcon />}
        onClick={onStart}
        className="w-full"
      >
        Start a chat
      </Button>
    </FeaturedCard>
  )
}
