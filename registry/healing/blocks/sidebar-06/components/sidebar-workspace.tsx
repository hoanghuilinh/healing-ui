"use client"

import * as React from "react"

import { HOME_PATH } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { SidebarSimple } from "@/registry/healing/blocks/sidebar-01/components/sidebar-simple"
import { goTo } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import {
  WorkspaceMenu,
  WorkspaceRail,
  WORKSPACES,
} from "@/registry/healing/blocks/sidebar-06/components/workspaces"
import { StorageCard } from "@/registry/healing/blocks/sidebar-card-01/components/storage-card"
import { useSidebar, type SidebarProps } from "@/registry/healing/ui/sidebar"

// Cột đổi không gian làm việc và thanh bên của không gian đang mở (Figma Sidebar, type workspace).
export function SidebarWorkspace({ variant }: Pick<SidebarProps, "variant">) {
  const { isMobile } = useSidebar()
  const [workspace, setWorkspace] = React.useState(WORKSPACES[0]?.id ?? "")
  const switcher = {
    value: workspace,
    onValueChange: (id: string) => {
      setWorkspace(id)
      goTo(HOME_PATH)
    },
  }
  return (
    <>
      <WorkspaceRail {...switcher} variant={variant} />
      <SidebarSimple
        variant={variant}
        brand={isMobile ? <WorkspaceMenu {...switcher} /> : null}
        featured={<StorageCard />}
      />
    </>
  )
}
