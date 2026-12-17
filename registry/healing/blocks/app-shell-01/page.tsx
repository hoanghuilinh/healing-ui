import { PlusIcon, MagnifierIcon } from "@healing-icons/react"

import { AppHeader } from "@/registry/healing/blocks/app-shell-01/components/app-header"
import { AppSidebar } from "@/registry/healing/blocks/app-shell-01/components/app-sidebar"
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
import { PageHeader } from "@/registry/healing/ui/page-header"
import { SidebarInset, SidebarProvider } from "@/registry/healing/ui/sidebar"

// Khung ứng dụng (Figma App shell 19136:1355, style flush, top bar, bottom none): thanh bên 280 viền phải; vùng chính đệm 20
// (trên 0), App header 64, Page header simple (tiêu đề, mô tả, Export, Invite, Add member, kẻ dưới), nội dung (Empty state).
// Header và Page header cách 12, header và nội dung cách 24. Thay nội dung trong <section> bằng trang của sản phẩm.
export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="px-2xl pb-3xl tablet:px-3xl">
        <div className="flex flex-col gap-xl">
          <AppHeader />
          <PageHeader
            title="Settings"
            description="Manage your team members and their account permissions here."
            divider
            actions={
              <>
                <Button hierarchy="secondary" size="sm">
                  Export
                </Button>
                <Button hierarchy="secondary" size="sm">
                  Invite
                </Button>
                <Button size="sm">Add member</Button>
              </>
            }
          />
        </div>
        <section aria-label="Content" className="flex flex-1 items-center justify-center py-8xl">
          <EmptyState size="md">
            <EmptyStateHeader>
              <EmptyStateMedia>
                <FeaturedIcon size="lg" color="gray" type="modern">
                  <MagnifierIcon />
                </FeaturedIcon>
              </EmptyStateMedia>
              <EmptyStateTitle as="h2">No members found</EmptyStateTitle>
              <EmptyStateDescription>Your search did not match any members. Try another name or invite someone new.</EmptyStateDescription>
            </EmptyStateHeader>
            <EmptyStateContent>
              <Button hierarchy="secondary">Clear search</Button>
              <Button iconLeading={<PlusIcon />}>Add member</Button>
            </EmptyStateContent>
          </EmptyState>
        </section>
      </SidebarInset>
    </SidebarProvider>
  )
}
