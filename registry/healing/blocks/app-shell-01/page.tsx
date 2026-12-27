import ExportIcon from "@healing-icons/react/outline/export"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"
import UserPlusIcon from "@healing-icons/react/outline/user-plus"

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

// Khung ứng dụng (Figma App shell 19136:1355, style flush, top bar): thanh bên, App header, Page header; trên điện thoại là App bar
// và Tab bar (xem app-shell.tsx). Thay Empty state bằng nội dung của trang.
const ACTIONS = [
  { label: "Export", icon: <ExportIcon aria-hidden /> },
  { label: "Invite", icon: <UserPlusIcon aria-hidden /> },
  { label: "Add member", icon: <PlusIcon aria-hidden />, primary: true },
]

export default function Page() {
  return (
    <AppShell
      current="#/projects/healing-ui"
      tab="Home"
      trail={["Home", "Projects", "Healing UI"]}
      page="Settings"
      description="Manage your team members and their account permissions here."
      divider
      actions={ACTIONS}
    >
      <EmptyState className="m-auto py-6xl">
        <EmptyStateHeader>
          <EmptyStateMedia>
            <FeaturedIcon size="lg" color="gray" type="modern">
              <MagnifierIcon />
            </FeaturedIcon>
          </EmptyStateMedia>
          <EmptyStateTitle as="h2">No members found</EmptyStateTitle>
          <EmptyStateDescription>
            Your search did not match any members. Try another name or invite
            someone new.
          </EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateContent>
          <Button hierarchy="secondary">Clear search</Button>
          <Button iconLeading={<PlusIcon />}>Add member</Button>
        </EmptyStateContent>
      </EmptyState>
    </AppShell>
  )
}
