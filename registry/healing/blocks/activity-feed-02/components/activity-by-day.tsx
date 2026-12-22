import {
  ActivityFeed,
  ActivityLink,
  type ActivityItem,
} from "@/registry/healing/blocks/activity-feed-01/components/activity-feed"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import { Bubble } from "@/registry/healing/ui/bubble"

// Lịch sử một dự án nhóm theo ngày (Figma .Activity feed group 19079:19671, separator connector): tiêu đề ngày là h3, trong hôm nay ghi
// giờ tương đối, ngày trước đó ghi giờ đồng hồ.

type Day = {
  id: string
  title: string
  dateTime: string
  items: readonly ActivityItem[]
}

const DAYS: readonly Day[] = [
  {
    id: "today",
    title: "Today",
    dateTime: "2026-01-06",
    items: [
      {
        name: "Phoenix Baker",
        time: "Just now",
        dateTime: "2026-01-06T16:40",
        unread: true,
        description: "Added a file",
        content: (
          <Attachments>
            <Attachment name="Design system brief.pdf" size="720 KB" href="#" />
          </Attachments>
        ),
      },
      {
        name: "Candice Wu",
        time: "12 mins ago",
        dateTime: "2026-01-06T16:28",
        unread: true,
        description: (
          <>
            Commented on <ActivityLink href="#">Homepage hero</ActivityLink>
          </>
        ),
        content: <Bubble>Can we try a shorter headline?</Bubble>,
      },
      {
        name: "Natali Craig",
        time: "1 hour ago",
        dateTime: "2026-01-06T15:40",
        description: (
          <>
            Moved <ActivityLink href="#">Pricing page</ActivityLink> to In
            review
          </>
        ),
      },
      {
        name: "Andi Lane",
        time: "5 hours ago",
        dateTime: "2026-01-06T11:40",
        description: "Created 7 tasks",
      },
    ],
  },
  {
    id: "yesterday",
    title: "Yesterday",
    dateTime: "2026-01-05",
    items: [
      {
        name: "Kate Morrison",
        time: "4:05 PM",
        dateTime: "2026-01-05T16:05",
        description: "Added a file",
        content: (
          <Attachments>
            <Attachment name="Meeting notes.txt" size="12 KB" href="#" />
          </Attachments>
        ),
      },
      {
        name: "Orlando Diggs",
        time: "1:18 PM",
        dateTime: "2026-01-05T13:18",
        description: (
          <>
            Assigned <ActivityLink href="#">Footer links</ActivityLink> to you
          </>
        ),
      },
    ],
  },
  {
    id: "jan-2",
    title: "Fri, Jan 2",
    dateTime: "2026-01-02",
    items: [
      {
        name: "Koray Okumus",
        time: "9:30 AM",
        dateTime: "2026-01-02T09:30",
        description: "Created the project",
      },
    ],
  },
]

export function ActivityByDay() {
  return (
    <div className="flex flex-col gap-5xl">
      {DAYS.map((day) => (
        <section
          key={day.id}
          aria-labelledby={`activity-${day.id}`}
          className="flex flex-col gap-xl"
        >
          <h3
            id={`activity-${day.id}`}
            className="text-sm font-semibold text-tertiary"
          >
            <time dateTime={day.dateTime}>{day.title}</time>
          </h3>
          <ActivityFeed
            separator="connector"
            aria-labelledby={`activity-${day.id}`}
            items={day.items}
          />
        </section>
      ))}
    </div>
  )
}
