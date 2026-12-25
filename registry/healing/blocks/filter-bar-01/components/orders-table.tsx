import * as React from "react"

import type {
  Order,
  OrderStatus,
} from "@/registry/healing/blocks/filter-bar-01/components/orders"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
} from "@/registry/healing/ui/empty-state"
import { Link } from "@/registry/healing/ui/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/healing/ui/table"

// Kết quả của thanh lọc: số đơn (đọc lại sau mỗi lần lọc) và bảng gọn. Màn hẹp chỉ giữ cột khách hàng, trạng thái, tổng tiền;
// mã đơn, ngày, kênh bán, quốc gia viết thành dòng nhỏ dưới tên khách.

const STATUS_COLOR: Record<
  OrderStatus,
  "success" | "warning" | "gray" | "error"
> = {
  Paid: "success",
  Pending: "warning",
  Refunded: "gray",
  Cancelled: "error",
}

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" })
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

type OrderCountProps = {
  /** Dòng số kết quả. Nút bỏ lọc biến mất sau khi bấm: đưa focus về đây để không mất chỗ (điện thoại không bật bàn phím như ô tìm). */
  ref?: React.Ref<HTMLParagraphElement>
  count: number
  /** Có hàm là hiện link bỏ mọi bộ lọc; để trống khi chưa lọc hoặc thanh đã có nút Clear. */
  onClear?: () => void
  className?: string
  /** Đứng ở cuối hàng, ví dụ khoảng ngày. */
  children?: React.ReactNode
}

/** Số kết quả (Figma showCount): đứng sau các ô lọc, màn hẹp xuống hàng riêng dưới thanh. */
export function OrderCount({
  ref,
  count,
  onClear,
  className,
  children,
}: OrderCountProps) {
  return (
    <div
      className={cn(
        "flex min-h-9 items-center gap-xl max-tablet:order-last max-tablet:min-h-0 max-tablet:w-full max-tablet:flex-wrap",
        className
      )}
    >
      <p
        ref={ref}
        role="status"
        tabIndex={-1}
        className="text-sm whitespace-nowrap text-tertiary outline-none"
      >
        {count} {count === 1 ? "order" : "orders"}
      </p>
      {onClear ? (
        <Link
          size="sm"
          hierarchy="gray"
          onClick={onClear}
          className="whitespace-nowrap"
        >
          Clear filters
        </Link>
      ) : null}
      {children}
    </div>
  )
}

type OrdersTableProps = {
  orders: readonly Order[]
  onClear: () => void
}

export function OrdersTable({ orders, onClear }: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <EmptyState className="rounded-xl border border-secondary px-2xl py-6xl">
        <EmptyStateHeader>
          <EmptyStateTitle as="h2">No orders match</EmptyStateTitle>
          <EmptyStateDescription>
            Try a different search or remove a filter.
          </EmptyStateDescription>
        </EmptyStateHeader>
        <EmptyStateContent>
          <Button size="sm" hierarchy="secondary" onClick={onClear}>
            Clear filters
          </Button>
        </EmptyStateContent>
      </EmptyState>
    )
  }
  return (
    <Table
      size="xs"
      aria-label="Orders"
      className="max-tablet:[&_td]:px-xl max-tablet:[&_th]:px-xl"
    >
      <TableHeader>
        <TableRow>
          <TableHead className="max-tablet:hidden">Order</TableHead>
          <TableHead className="max-tablet:hidden">Date</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="max-tablet:hidden">Channel</TableHead>
          <TableHead className="max-desktop:hidden">Country</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium max-tablet:hidden">
              #{order.id}
            </TableCell>
            <TableCell className="text-tertiary max-tablet:hidden">
              {day.format(order.date)}
            </TableCell>
            <TableCell
              rowHeader
              className="font-medium max-tablet:whitespace-normal"
            >
              {order.customer}
              {/* Màn hẹp bớt cột: phần thiếu viết dưới tên khách. */}
              <span className="block text-xs font-normal text-tertiary tablet:hidden">
                #{order.id} · {day.format(order.date)}
              </span>
              <span className="block text-xs font-normal text-tertiary desktop:hidden">
                <span className="tablet:hidden">{order.channel} · </span>
                {order.country}
              </span>
            </TableCell>
            <TableCell>
              <Badge size="sm" color={STATUS_COLOR[order.status]}>
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-tertiary max-tablet:hidden">
              {order.channel}
            </TableCell>
            <TableCell className="text-tertiary max-desktop:hidden">
              {order.country}
            </TableCell>
            <TableCell className="text-right text-tertiary tabular-nums">
              {money.format(order.total)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
