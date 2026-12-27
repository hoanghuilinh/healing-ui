import BoltSpeedIcon from "@healing-icons/react/outline/bolt-speed"

import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Figma .Nav featured card type=upgrade-cta.
export function UpgradeCard() {
  return (
    <FeaturedCard
      outline
      title="Upgrade to Pro"
      aside={
        <Badge type="modern" size="sm">
          20% off
        </Badge>
      }
      description="Unlimited projects, custom roles and priority support."
      media={
        <FeaturedIcon type="modern" color="gray">
          <BoltSpeedIcon />
        </FeaturedIcon>
      }
    >
      <Button
        size="sm"
        render={<a href="#/settings/plan" />}
        className="w-full"
      >
        See plans
      </Button>
    </FeaturedCard>
  )
}
