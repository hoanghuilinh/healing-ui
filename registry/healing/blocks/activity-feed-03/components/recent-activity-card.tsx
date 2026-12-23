import {
  ActivityFeed,
  ActivityLink,
  type ActivityItem,
} from "@/registry/healing/blocks/activity-feed-01/components/activity-feed"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/registry/healing/ui/card"
import { Link } from "@/registry/healing/ui/link"

// Thẻ hoạt động gần đây cho cột bên của trang tổng quan (Figma Activity feed separator none, size sm): năm mục mới nhất, xem thêm ở
// trang riêng.

const RECENT: readonly ActivityItem[] = [
  {
    name: "Lana Steiner",
    time: "2 mins ago",
    dateTime: "2026-01-06T16:38",
    unread: true,
    description: (
      <>
        Invited <ActivityLink href="#">Alisa Hester</ActivityLink> to the team
      </>
    ),
  },
  {
    name: "Candice Wu",
    time: "12 mins ago",
    dateTime: "2026-01-06T16:28",
    unread: true,
    description: (
      <>
        Commented in{" "}
        <ActivityLink href="#">Marketing site redesign</ActivityLink>
      </>
    ),
  },
  {
    name: "Natali Craig",
    time: "1 hour ago",
    dateTime: "2026-01-06T15:40",
    description: (
      <>
        Was added to{" "}
        <ActivityLink href="#">Marketing site redesign</ActivityLink>
      </>
    ),
  },
  {
    name: "Drew Cano",
    time: "2 hours ago",
    dateTime: "2026-01-06T14:40",
    description: (
      <>
        Refunded invoice <ActivityLink href="#">#3062</ActivityLink>
      </>
    ),
  },
  {
    name: "Koray Okumus",
    time: "Yesterday",
    dateTime: "2026-01-05T09:30",
    description: (
      <>
        Created the project{" "}
        <ActivityLink href="#">Marketing site redesign</ActivityLink>
      </>
    ),
  },
]

export function RecentActivityCard() {
  return (
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle level={2} id="recent-activity">
            Recent activity
          </CardTitle>
        </CardHeading>
        <CardAction>
          <Link href="#" size="sm" hierarchy="gray">
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ActivityFeed
          separator="none"
          size="sm"
          aria-labelledby="recent-activity"
          items={RECENT}
        />
      </CardContent>
    </Card>
  )
}
