"use client"

import HouseIcon from "@healing-icons/react/outline/house"

import {
  Breadcrumb,
  BreadcrumbBack,
  BreadcrumbDropdown,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  type BreadcrumbProps,
} from "@/registry/healing/ui/breadcrumb"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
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

// Figma type=account-dropdowns: cấp workspace, dự án là nút mở Menu để đổi tại chỗ; trang hiện tại vẫn là BreadcrumbPage.
function DropdownLevel({ name, items }: { name: string; items: readonly string[] }) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <BreadcrumbDropdown>
            <Avatar size="sm" shape="rounded" aria-hidden>
              <AvatarFallback>{name.slice(0, 1)}</AvatarFallback>
            </Avatar>
            {name}
          </BreadcrumbDropdown>
        }
      />
      <MenuContent align="start">
        {items.map((it) => (
          <MenuItem key={it}>{it}</MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

export function DropdownExample() {
  return (
    <Breadcrumb aria-label="Breadcrumb (chọn workspace)">
      <BreadcrumbList>
        <BreadcrumbItem>
          <DropdownLevel name="Healing" items={["Healing", "Studio", "Cá nhân"]} />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownLevel name="Website" items={["Website", "App", "Design system"]} />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Cài đặt</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
