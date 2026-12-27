"use client"

import {
  Breadcrumb,
  BreadcrumbBack,
  BreadcrumbDropdown,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  type BreadcrumbType,
} from "@/registry/healing/ui/breadcrumb"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"

import spec from "../../../../../scripts/review/breadcrumb.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/breadcrumb.json.
// Figma: chữ mặc định Home, Projects, Healing UI, Settings; text-with-line rộng 480 (desktop), 320 (mobile);
// account-dropdowns: hai cấp "Title" (Avatar sm rounded) rồi Settings. Mobile: ← Healing UI.

type V = { type: string; breakpoint: string }

function Dropdown() {
  return (
    <BreadcrumbDropdown>
      <Avatar size="sm" shape="rounded">
        <AvatarFallback>T</AvatarFallback>
      </Avatar>
      Title
    </BreadcrumbDropdown>
  )
}

function Sample({ v }: { v: V }) {
  const dropdowns = v.type === "account-dropdowns"
  const type = (dropdowns ? "text" : v.type) as BreadcrumbType
  const line = v.type === "text-with-line"
  const width = line ? (v.breakpoint === "mobile" ? "w-80" : "w-120") : undefined
  if (v.breakpoint === "mobile") {
    return (
      <Breadcrumb type={type} aria-label={`${v.type} mobile`} className={width}>
        <BreadcrumbBack href="#">Healing UI</BreadcrumbBack>
      </Breadcrumb>
    )
  }
  return (
    <Breadcrumb type={type} aria-label={v.type} className={width}>
      <BreadcrumbList>
        {dropdowns ? (
          <>
            <BreadcrumbItem>
              <Dropdown />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <Dropdown />
            </BreadcrumbItem>
          </>
        ) : (
          <>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Healing UI</BreadcrumbLink>
            </BreadcrumbItem>
          </>
        )}
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default function BreadcrumbReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <Sample key={i} v={v} />
          ))}
        </div>
      ))}
    </div>
  )
}
