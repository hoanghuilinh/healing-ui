import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"

// Thay cho các hàng khi bảng trống: bộ lọc không khớp gì (có nút bỏ lọc), hoặc chưa có dữ liệu.

type TableEmptyProps = {
  title: string
  description: string
  onClear?: () => void
}

export function TableEmpty({ title, description, onClear }: TableEmptyProps) {
  return (
    <EmptyState className="px-2xl py-8xl">
      <EmptyStateHeader>
        <EmptyStateTitle as="h3">{title}</EmptyStateTitle>
        <EmptyStateDescription>{description}</EmptyStateDescription>
      </EmptyStateHeader>
      {onClear ? (
        <EmptyStateContent>
          <Button size="sm" hierarchy="secondary" onClick={onClear}>
            Clear filters
          </Button>
        </EmptyStateContent>
      ) : null}
    </EmptyState>
  )
}
