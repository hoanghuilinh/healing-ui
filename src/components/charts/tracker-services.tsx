import { ChartCard } from "@/registry/healing/ui/chart-card"
import { Tracker, type TrackerStatus } from "@/registry/healing/ui/tracker"

const DAY = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})
const SERVICES: {
  name: string
  uptime: string
  /** Ngày có sự cố, đếm từ 23/11. */
  issues: Record<number, TrackerStatus>
}[] = [
  { name: "API", uptime: "99.98%", issues: { 9: "warning", 21: "error" } },
  { name: "Dashboard", uptime: "100%", issues: {} },
  {
    name: "Webhooks",
    uptime: "99.71%",
    issues: { 8: "warning", 9: "error", 10: "warning", 24: "warning" },
  },
  { name: "Email", uptime: "99.94%", issues: { 15: "warning" } },
]

export function TrackerServices() {
  return (
    <ChartCard title="System status" description="Last 30 days">
      <ul className="flex flex-1 flex-col justify-between gap-2xl">
        {SERVICES.map(({ name, uptime, issues }) => (
          <li key={name} className="flex flex-col gap-md text-sm">
            <span className="flex justify-between font-medium">
              <span className="text-secondary">{name}</span>
              <span className="text-primary tabular-nums">{uptime}</span>
            </span>
            <Tracker
              label={`${name} uptime, last 30 days: ${uptime}`}
              data={Array.from({ length: 30 }, (_, i) => ({
                label: DAY.format(Date.UTC(2026, 10, 23 + i)),
                status: issues[i] ?? "success",
              }))}
            />
          </li>
        ))}
      </ul>
    </ChartCard>
  )
}
