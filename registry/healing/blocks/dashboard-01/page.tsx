import ExportIcon from "@healing-icons/react/outline/export"
import PlusIcon from "@healing-icons/react/outline/plus"

import { AppShell } from "@/registry/healing/blocks/app-shell-01/components/app-shell"
import { ChannelChart } from "@/registry/healing/blocks/dashboard-01/components/channel-chart"
import { ChartRow } from "@/registry/healing/blocks/dashboard-01/components/chart-row"
import {
  MetricCards,
  type DashboardMetric,
} from "@/registry/healing/blocks/dashboard-01/components/metric-cards"
import { RecentInvoices } from "@/registry/healing/blocks/dashboard-01/components/recent-invoices"
import { RevenueChart } from "@/registry/healing/blocks/dashboard-01/components/revenue-chart"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

// Trang tổng quan (Figma Dashboard page 17152:5002, type overview) trong khung app-shell-01: thẻ số liệu, doanh thu theo thời gian, đơn
// hàng theo kênh, hoá đơn gần đây.
const METRICS: DashboardMetric[] = [
  { label: "Revenue", value: "$48,210", change: "12%" },
  { label: "Orders", value: "1,284", change: "8%" },
  { label: "Customers", value: "3,902", change: "4%" },
  { label: "Conversion", value: "3.2%", change: "0.4%", trend: "negative" },
]

const ACTIONS = [
  { label: "Export", icon: <ExportIcon aria-hidden /> },
  { label: "New report", icon: <PlusIcon aria-hidden />, primary: true },
]

export default function Page() {
  return (
    <AppShell
      current="#/dashboard"
      tab="Dashboard"
      page="Dashboard"
      heading="Welcome back, Olivia"
      description="Here is how your store is doing today."
      subtitle="Welcome back, Olivia"
      avatar={
        <Avatar size="2xl" shape="rounded">
          <AvatarFallback>OR</AvatarFallback>
        </Avatar>
      }
      actions={ACTIONS}
    >
      <MetricCards metrics={METRICS} />
      <ChartRow>
        <RevenueChart />
        <ChannelChart />
      </ChartRow>
      <RecentInvoices />
    </AppShell>
  )
}
