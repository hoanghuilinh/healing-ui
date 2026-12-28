import * as React from "react"

import { Badge } from "@/registry/healing/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
} from "@/registry/healing/ui/card"

// Thẻ bọc bảng dữ liệu (Figma Table: Card header, thanh lọc, bảng, chân bảng), bo 12. Màn hẹp: các nút xuống hàng riêng, menu vẫn ở góc.

type TableCardProps = {
  titleId: string
  title: string
  /** Số mục đang hiện, ví dụ "12 members". Trình đọc màn hình đọc lại mỗi khi bộ lọc đổi. */
  count: string
  description: string
  /** Nút phụ rồi nút chính. */
  actions?: React.ReactNode
  /** Menu ba chấm. */
  menu?: React.ReactNode
  children: React.ReactNode
}

export function TableCard({
  titleId,
  title,
  count,
  description,
  actions,
  menu,
  children,
}: TableCardProps) {
  return (
    <Card
      size="lg"
      className="@container rounded-xl shadow-xs print:@container-normal"
    >
      <CardHeader className="max-tablet:gap-y-2xl max-tablet:px-2xl">
        <CardHeading>
          <div className="flex flex-wrap items-center gap-x-sm">
            <CardTitle level={2} id={titleId}>
              {title}
            </CardTitle>
            <span role="status" className="inline-flex">
              <Badge size="sm" type="modern">
                {count}
              </Badge>
            </span>
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeading>
        {actions ? (
          <CardAction wrap className="max-tablet:gap-md">
            {actions}
          </CardAction>
        ) : null}
        {menu ? <CardAction>{menu}</CardAction> : null}
      </CardHeader>
      {children}
    </Card>
  )
}
