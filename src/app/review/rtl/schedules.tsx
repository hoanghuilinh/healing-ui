import { BarList } from "@/registry/healing/ui/bar-list"
import { ContentLabel } from "@/registry/healing/ui/content-label"
import { DirectionProvider } from "@/registry/healing/ui/direction"
import { EventCalendar } from "@/registry/healing/ui/event-calendar"
import { GanttChart } from "@/registry/healing/ui/gantt-chart"
import { MessageLinkCard } from "@/registry/healing/ui/message"
import { ResourceSchedule } from "@/registry/healing/ui/resource-schedule"

import { NAMES } from "./names"

const LENGTHS = ["short", "long"] as const
const TODAY = new Date(2026, 9, 8)

/** Tên việc, sự kiện, liên kết, nguồn: chữ người dùng nhập, mỗi chỗ một tên ngắn và một tên dài viết bằng chữ của chiều kia. */
export function ScheduleNameCases() {
  return (["ltr", "rtl"] as const).map((dir) => {
    const events = LENGTHS.map((length, i) => ({
      id: length,
      title: NAMES[dir][length],
      start: new Date(2026, 9, 8 + i, 9),
      end: new Date(2026, 9, 8 + i, 10),
    }))
    const calendar = { today: TODAY, defaultDate: TODAY, now: TODAY, events }
    return (
      <DirectionProvider key={dir} direction={dir}>
        <section
          aria-label={`Tên việc và sự kiện, ${dir}`}
          dir={dir}
          className="flex flex-wrap items-start gap-2xl *:min-w-0"
        >
          <div data-case="content-label" className="flex w-64 flex-col gap-lg">
            {LENGTHS.map((length) => (
              <ContentLabel key={length} title={NAMES[dir][length]} />
            ))}
          </div>
          <div data-case="link-card" className="flex w-64 flex-col gap-lg">
            {LENGTHS.map((length) => (
              <MessageLinkCard
                key={length}
                title={NAMES[dir][length]}
                description={NAMES[dir][length]}
              />
            ))}
          </div>
          <div data-case="bar-list" className="w-64">
            <BarList
              label="Bar list"
              data={LENGTHS.map((length) => ({
                name: NAMES[dir][length],
                value: 5,
              }))}
            />
          </div>
          <div data-case="gantt" className="w-[56rem]">
            <GanttChart
              today={TODAY}
              start={new Date(2026, 9, 5)}
              weeks={4}
              tasks={LENGTHS.map((length) => ({
                id: length,
                name: NAMES[dir][length],
                start: new Date(2026, 9, 6),
                end: new Date(2026, 9, 14),
              }))}
            />
          </div>
          <div data-case="month" className="w-[56rem]">
            <EventCalendar {...calendar} views={["month"]} />
          </div>
          <div data-case="week" className="h-96 w-[56rem]">
            <EventCalendar {...calendar} views={["week"]} />
          </div>
          <div data-case="agenda" className="w-88">
            <EventCalendar {...calendar} views={["agenda"]} />
          </div>
          <div data-case="room" className="w-[56rem]">
            <ResourceSchedule
              date={TODAY}
              now={TODAY}
              startHour={9}
              endHour={12}
              resources={[{ id: "room", name: "A" }]}
              events={[
                {
                  id: "short",
                  resourceId: "room",
                  title: NAMES[dir].short,
                  start: new Date(2026, 9, 8, 9),
                  end: new Date(2026, 9, 8, 10),
                },
                {
                  id: "long",
                  resourceId: "room",
                  title: NAMES[dir].long,
                  start: new Date(2026, 9, 8, 10),
                  end: new Date(2026, 9, 8, 11),
                },
              ]}
            />
          </div>
        </section>
      </DirectionProvider>
    )
  })
}
