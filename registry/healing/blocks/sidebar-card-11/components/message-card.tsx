import {
  FeaturedCard,
  FeaturedCardActions,
  FeaturedCardClose,
} from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Link } from "@/registry/healing/ui/link"

// Figma .Nav featured card type=message: người gửi là tiêu đề của thẻ, chữ của tin là text-secondary.
export function MessageCard() {
  return (
    <FeaturedCard
      outline
      title="Lana Steiner"
      aside={<span className="text-quaternary">5 min ago</span>}
      description={
        <span className="text-secondary">
          Can you check the new navigation before the demo?
        </span>
      }
      media={
        <Avatar>
          <AvatarFallback>LS</AvatarFallback>
        </Avatar>
      }
    >
      <FeaturedCardActions>
        <FeaturedCardClose>Mark as read</FeaturedCardClose>
        <Link size="sm" href="#/messages/lana-steiner">
          Reply
        </Link>
      </FeaturedCardActions>
    </FeaturedCard>
  )
}
