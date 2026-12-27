import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Skeleton, SkeletonText } from "@/registry/healing/ui/skeleton"

// Ô tên của hàng (Figma Table cell avatar, file-type-icon): hình 40 ở đầu, tên và một dòng mô tả, dài quá thì cắt bằng dấu ba chấm.

/**
 * Lớp cho cột chứa LeadCell: rộng hết phần các cột khác để lại, tên dài không đẩy cột khác ra ngoài. Màn hẹp thì bảng cuộn ngang nên cột
 * theo chữ, tối đa 256 px. Các cột khác có bề rộng riêng từ thẻ 1152 px thì thêm @6xl:w-auto.
 */
export const LEAD_COLUMN = "w-full max-w-64 @2xl:max-w-0 @2xl:min-w-46"

type LeadCellProps = {
  /** Avatar, logo, icon loại tệp. Chỉ để trang trí: tên đã có ở dòng chữ. */
  media: React.ReactNode
  title: string
  description: string
  /** Có thì tên là link mở mục đó. */
  href?: string
}

export function LeadCell({ media, title, description, href }: LeadCellProps) {
  return (
    <span className="flex items-center gap-xl">
      <span aria-hidden="true" className="flex shrink-0">
        {media}
      </span>
      <span className="flex min-w-0 flex-col items-start">
        {href ? (
          <a
            href={href}
            title={title}
            dir="auto"
            className="max-w-full truncate rounded-xs font-medium outline-none hover:underline focus-visible:shadow-focus-ring"
          >
            {title}
          </a>
        ) : (
          <span
            title={title}
            dir="auto"
            className="max-w-full truncate font-medium"
          >
            {title}
          </span>
        )}
        <span
          title={description}
          dir="auto"
          className="max-w-full truncate text-tertiary"
        >
          {description}
        </span>
      </span>
    </span>
  )
}

export function PersonCell({ name, email }: { name: string; email: string }) {
  return (
    <LeadCell
      media={
        <Avatar size="lg">
          <AvatarFallback>{initials(name)}</AvatarFallback>
        </Avatar>
      }
      title={name}
      description={email}
    />
  )
}

export function LeadCellSkeleton() {
  return (
    <span className="flex items-center gap-xl">
      <Skeleton shape="circle" />
      <SkeletonText lines={2} size="sm" className="w-36" />
    </span>
  )
}

function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
}
