import { AppHeader } from "@/registry/healing/blocks/app-shell-01/components/app-header"
import { AppSidebar } from "@/registry/healing/blocks/app-shell-01/components/app-sidebar"
import { MetricCards } from "@/registry/healing/blocks/dashboard-01/components/metric-cards"
import { RecentInvoices } from "@/registry/healing/blocks/dashboard-01/components/recent-invoices"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import { PageHeader } from "@/registry/healing/ui/page-header"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"

// Bảng điều khiển (Figma Dashboard page 17152:5002, type overview) trong khung app-shell-01: Page header kiểu avatar, hàng thẻ
// số liệu, bảng hoá đơn gần đây; các khối cách 24. Hàng biểu đồ (Revenue, Sales by channel) chưa có: chờ thư viện biểu đồ.
export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar current="Analytics" />
      <SidebarInset className="gap-4xl px-2xl pb-3xl tablet:px-3xl">
        <div className="flex flex-col gap-xl">
          <AppHeader trail={["Home"]} page="Dashboard" />
          <PageHeader
            divider={false}
            avatar={
              <Avatar size="2xl" shape="rounded">
                <AvatarFallback>OR</AvatarFallback>
              </Avatar>
            }
            title="Welcome back, Olivia"
            description="Here is how your store is doing today."
            actions={
              <>
                <Button hierarchy="secondary" size="sm">
                  Export
                </Button>
                <Button size="sm">New report</Button>
              </>
            }
          />
        </div>
        <MetricCards />
        <RecentInvoices />
      </SidebarInset>
    </SidebarProvider>
  )
}
