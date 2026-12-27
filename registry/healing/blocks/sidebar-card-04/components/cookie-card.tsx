import CookieIcon from "@healing-icons/react/outline/cookie"

import {
  FeaturedCard,
  FeaturedCardActions,
  FeaturedCardClose,
} from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

type CookieCardProps = {
  /** Chỉ dùng cookie cần thiết. Bấm X cũng tính là từ chối: chưa đồng ý thì không được đặt cookie khác. */
  onReject?: () => void
  onAccept?: () => void
}

// Figma .Nav featured card type=cookie-preferences: Featured icon md outline brand.
export function CookieCard({ onReject, onAccept }: CookieCardProps) {
  return (
    <FeaturedCard
      title="Cookies"
      description="Optional cookies show us how people use the product. You can change your choice in settings."
      media={
        <FeaturedIcon type="outline" color="brand">
          <CookieIcon />
        </FeaturedIcon>
      }
      onDismiss={onReject}
    >
      <FeaturedCardActions>
        <FeaturedCardClose>Reject</FeaturedCardClose>
        <FeaturedCardClose hierarchy="color" onClose={onAccept}>
          Accept all
        </FeaturedCardClose>
      </FeaturedCardActions>
    </FeaturedCard>
  )
}
