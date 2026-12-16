"use client"

import { HouseIcon } from "@healing-icons/react"

import {
  Breadcrumb,
  BreadcrumbBack,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  type BreadcrumbProps,
} from "@/registry/healing/ui/breadcrumb"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/registry/healing/ui/menu"

// Nhiều Breadcrumb trên một trang demo: mỗi cái một tên riêng để các vùng nav không trùng tên (thực tế mỗi trang một cái).
export function BasicExample({ label = "Breadcrumb", ...props }: Pick<BreadcrumbProps, "type" | "separator"> & { label?: string }) {
  return (
    <Breadcrumb aria-label={label} {...props}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#" aria-label="Trang chủ">
            <HouseIcon aria-hidden />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Cài đặt</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Nhóm</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Thành viên</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export function EllipsisExample() {
  return (
    <Breadcrumb aria-label="Breadcrumb (rút gọn)">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Healing UI</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <Menu>
            <MenuTrigger render={<BreadcrumbEllipsis />} />
            <MenuContent align="start">
              <MenuItem render={<a href="#" />}>Dự án</MenuItem>
              <MenuItem render={<a href="#" />}>Thiết kế</MenuItem>
              <MenuItem render={<a href="#" />}>Thư viện</MenuItem>
            </MenuContent>
          </Menu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Component</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export function ResponsiveExample() {
  return (
    <Breadcrumb aria-label="Breadcrumb (mobile)">
      <BreadcrumbList className="hidden tablet:flex">
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Healing UI</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Component</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
      <BreadcrumbBack href="#" className="tablet:hidden">
        Component
      </BreadcrumbBack>
    </Breadcrumb>
  )
}
