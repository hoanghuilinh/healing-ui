import * as React from "react"

import { Button } from "@/registry/healing/ui/button"

// Hành động của trang, khai một lần: từ 768 là nút ở Page header, màn hẹp hơn nằm trong menu ba chấm của MobileAppBar.

export type PageAction = {
  label: string
  /** Icon trong menu ba chấm. */
  icon: React.ReactNode
  /** Nút chính của trang, mỗi trang nhiều nhất một. */
  primary?: boolean
  onSelect?: () => void
}

export function PageActions({ actions }: { actions: readonly PageAction[] }) {
  return actions.map((action) => (
    <Button
      key={action.label}
      size="sm"
      hierarchy={action.primary ? "primary" : "secondary"}
      onClick={action.onSelect}
    >
      {action.label}
    </Button>
  ))
}
