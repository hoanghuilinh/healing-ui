import DatabaseIcon from "@healing-icons/react/outline/database"
import PlusIcon from "@healing-icons/react/outline/plus"

import { AppShell } from "@/registry/healing/blocks/app-shell-01/components/app-shell"
import { Button } from "@/registry/healing/ui/button"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"

// Trang tổng quan khi chưa có dữ liệu (Figma Dashboard page 17152:5002, type empty): một việc cần làm thay cho loạt thẻ toàn số 0.
export default function Page() {
  return (
    <AppShell
      current="#/dashboard"
      tab="Dashboard"
      page="Dashboard"
      description="Welcome to Acme. Your numbers will show up here once data starts flowing."
    >
      <EmptyState size="md" className="m-auto py-6xl">
        <EmptyStateHeader>
          <EmptyStateMedia>
            <FeaturedIcon size="lg" color="gray" type="modern">
              <DatabaseIcon />
            </FeaturedIcon>
          </EmptyStateMedia>
          <EmptyStateTitle as="h2">No data yet</EmptyStateTitle>
          <EmptyStateDescription>
            Connect a data source or import a CSV to see revenue, orders and
            customers here.
          </EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateContent>
          <Button hierarchy="secondary">Import CSV</Button>
          <Button iconLeading={<PlusIcon />}>Connect data source</Button>
        </EmptyStateContent>
      </EmptyState>
    </AppShell>
  )
}
