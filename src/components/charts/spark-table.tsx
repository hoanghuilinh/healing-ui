import { ChartCard } from "@/registry/healing/ui/chart-card"
import { SparkChart, type SparkTrend } from "@/registry/healing/ui/spark-chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"

const ROWS: {
  page: string
  views: string
  change: string
  trend: SparkTrend
  data: number[]
}[] = [
  {
    page: "Pricing",
    views: "3,160",
    change: "+12%",
    trend: "positive",
    data: [38, 41, 40, 46, 49, 52, 58],
  },
  {
    page: "Blog",
    views: "1,890",
    change: "−8%",
    trend: "negative",
    data: [34, 33, 35, 30, 28, 27, 25],
  },
  {
    page: "Contact",
    views: "640",
    change: "0%",
    trend: "neutral",
    data: [9, 10, 9, 9, 10, 9, 9],
  },
]

export function SparkTable() {
  return (
    <ChartCard
      title="Page views"
      description="Last 7 days, with the trend on each row"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Page</TableHead>
            <TableHead>Views</TableHead>
            <TableHead>Trend</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.page}>
              <TableCell>{row.page}</TableCell>
              <TableCell>{row.views}</TableCell>
              <TableCell>
                <span className="flex items-center gap-md">
                  <SparkChart
                    trend={row.trend}
                    data={row.data}
                    domain={[0, Math.max(...row.data) * 1.2]}
                  />
                  <bdi>{row.change}</bdi>
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ChartCard>
  )
}
