import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"
import UndoIcon from "@healing-icons/react/outline/undo"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import type { InvoiceStatus } from "@/registry/healing/blocks/dashboard-01/components/invoices"
import { Badge, type BadgeColor } from "@/registry/healing/ui/badge"

const LOOK: Record<
  InvoiceStatus,
  { color: BadgeColor; icon: React.ReactNode }
> = {
  Paid: { color: "success", icon: <CheckIcon /> },
  Refunded: { color: "gray", icon: <UndoIcon className="rtl:-scale-x-100" /> },
  Cancelled: { color: "error", icon: <XmarkIcon /> },
}

/** Trạng thái hoá đơn: màu đi cùng icon và chữ, không chỉ dựa vào màu. */
export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const { color, icon } = LOOK[status]
  return (
    <Badge type="outline-pill" size="sm" color={color} iconLeading={icon}>
      {status}
    </Badge>
  )
}
