import {
  ActivityFeed,
  ActivityLink,
  type ActivityItem,
} from "@/registry/healing/blocks/activity-feed-01/components/activity-feed"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import { Badge } from "@/registry/healing/ui/badge"
import { Bubble } from "@/registry/healing/ui/bubble"

// Hoạt động của nhóm, mới nhất trước (Figma Activity feed separator line): mời người, bình luận, nhãn, tệp và tin nhắn.

const PROJECT = <ActivityLink href="#">Marketing site redesign</ActivityLink>

const ACTIVITIES: readonly ActivityItem[] = [
  {
    name: "Phoenix Baker",
    time: "Just now",
    dateTime: "2026-01-06T16:40",
    unread: true,
    description: <>Added a file to {PROJECT}</>,
    content: (
      <Attachments>
        <Attachment name="Design system brief.pdf" size="720 KB" href="#" />
      </Attachments>
    ),
  },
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
    name: "Demi Wilkinson",
    time: "5 mins ago",
    dateTime: "2026-01-06T16:35",
    unread: true,
    description: (
      <>
        Invited <ActivityLink href="#">Levi Rocha</ActivityLink> to the team
      </>
    ),
  },
  {
    name: "Candice Wu",
    time: "12 mins ago",
    dateTime: "2026-01-06T16:28",
    unread: true,
    description: <>Commented in {PROJECT}</>,
  },
  {
    name: "Natali Craig",
    time: "1 hour ago",
    dateTime: "2026-01-06T15:40",
    description: <>Was added to {PROJECT}</>,
  },
  {
    name: "Drew Cano",
    time: "2 hours ago",
    dateTime: "2026-01-06T14:40",
    description: <>Added 3 labels to the project {PROJECT}</>,
    content: (
      <>
        <Badge size="sm" type="outline-pill" color="brand">
          Design
        </Badge>
        <Badge size="sm" type="outline-pill" color="purple">
          Marketing
        </Badge>
        <Badge size="sm" type="outline-pill" color="orange">
          Website
        </Badge>
      </>
    ),
  },
  {
    name: "Orlando Diggs",
    time: "3 hours ago",
    dateTime: "2026-01-06T13:40",
    description: (
      <>
        Invited <ActivityLink href="#">Lana Steiner</ActivityLink> to the team
      </>
    ),
  },
  {
    name: "Andi Lane",
    time: "5 hours ago",
    dateTime: "2026-01-06T11:40",
    description: <>Created 7 tasks in {PROJECT}</>,
  },
  {
    name: "Kate Morrison",
    time: "Yesterday",
    dateTime: "2026-01-05T16:05",
    description: <>Added a file to {PROJECT}</>,
    content: (
      <Attachments>
        <Attachment name="Meeting notes.txt" size="12 KB" href="#" />
      </Attachments>
    ),
  },
  {
    name: "Koray Okumus",
    time: "Yesterday",
    dateTime: "2026-01-05T09:30",
    description: <>Created the project {PROJECT}</>,
  },
  {
    name: "Ava Wright",
    time: "2 days ago",
    dateTime: "2026-01-04T10:12",
    description: "Sent you a message",
    content: <Bubble>Looks good to me. Ship it after the review.</Bubble>,
  },
  {
    name: "Eve Leroy",
    time: "3 days ago",
    dateTime: "2026-01-03T15:20",
    description: "Sent you a file",
    content: (
      <Attachments>
        <Attachment name="Product demo.mp4" size="16 MB" href="#" />
      </Attachments>
    ),
  },
  {
    name: "Rene Wells",
    time: "Last week",
    dateTime: "2025-12-30T14:02",
    description: "Sent you a message",
    content: <Bubble>Added the final copy to the brief.</Bubble>,
  },
  {
    name: "Zahir Mays",
    time: "Last week",
    dateTime: "2025-12-29T09:15",
    description: (
      <>
        Invited <ActivityLink href="#">Mollie Hall</ActivityLink> to the team
      </>
    ),
  },
  {
    name: "Joshua Wilson",
    time: "2 weeks ago",
    dateTime: "2025-12-23T11:00",
    description: (
      <>
        Invited <ActivityLink href="#">Ava Wright</ActivityLink> to the team
      </>
    ),
  },
]

export function TeamActivity() {
  return <ActivityFeed aria-label="Team activity" items={ACTIVITIES} />
}
