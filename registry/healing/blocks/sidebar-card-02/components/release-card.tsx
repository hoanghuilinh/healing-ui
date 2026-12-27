import {
  FeaturedCard,
  FeaturedCardActions,
  FeaturedCardClose,
} from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { Link } from "@/registry/healing/ui/link"
import { VideoPlayer } from "@/registry/healing/ui/video-player"

// Figma .Nav featured card type=image: Video player sm 216 × 121,5 bo 8. Video mẫu chỉ có trên website Healing UI: thay src, poster bằng video của bạn.
export function ReleaseCard() {
  return (
    <FeaturedCard
      title="New dashboard"
      description="Watch the short tour to see what changed this month."
    >
      <VideoPlayer
        size="sm"
        label="Dashboard tour, video"
        src="/examples/sample-video.webm"
        poster="/examples/sample-video-poster.jpg"
        preload="none"
      />
      <FeaturedCardActions>
        <FeaturedCardClose />
        <Link size="sm" href="#/releases">
          What’s new
        </Link>
      </FeaturedCardActions>
    </FeaturedCard>
  )
}
