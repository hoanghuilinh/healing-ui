import * as React from "react"
import BoltFillIcon from "@healing-icons/react/fill/bolt"
import CalendarFillIcon from "@healing-icons/react/fill/calendar"
import ChatBubbleFillIcon from "@healing-icons/react/fill/chat-bubble"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import DatabaseFillIcon from "@healing-icons/react/fill/database"
import FolderCloudFillIcon from "@healing-icons/react/fill/folder-cloud"
import InboxFillIcon from "@healing-icons/react/fill/inbox"
import NotebookFillIcon from "@healing-icons/react/fill/notebook"
import CheckListFillIcon from "@healing-icons/react/fill/check-list"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"

import { AppIcon, type AppIconColor } from "./app-icon"

// Block features-07 (Figma Features section 1344:104, type integrations-icons-01): desktop hai cột cách 96, trái là Badge
// outline-pill brand (lg, mobile md) cách 12 (mobile 16) là tiêu đề, mô tả cách 20 (mobile 16), cách 32 là hai Button xl
// (Demo secondary có icon phát, All integrations primary; mobile xếp dọc full width, primary lên trước). Phải là 8 ô ứng dụng
// 88 (mobile 68), viền border-primary, bóng xs, cách 32 (mobile 16), căn giữa; trong mỗi ô là icon ứng dụng 56 (mobile 45).
// Nội dung mẫu không mang thương hiệu thật: Figma dùng logo công ty hư cấu, code dùng icon và tên chung trên ô màu của Figma.
// Figma chỉ có theme default.

export type Integration = {
  name: string
  icon: React.ReactNode
  color: AppIconColor
}

const APPS: Integration[] = [
  { name: "Docs", icon: <NotebookFillIcon />, color: "violet" },
  { name: "Chat", icon: <ChatBubbleFillIcon />, color: "green" },
  { name: "Drive", icon: <FolderCloudFillIcon />, color: "purple" },
  { name: "Help desk", icon: <InboxFillIcon />, color: "indigo" },
  { name: "Tracker", icon: <CheckListFillIcon />, color: "blue" },
  { name: "Storage", icon: <DatabaseFillIcon />, color: "blue" },
  { name: "Automation", icon: <BoltFillIcon />, color: "pink" },
  { name: "Calendar", icon: <CalendarFillIcon />, color: "black" },
]

export function IntegrationTile({ name, icon, color }: Integration) {
  return (
    <li className="flex size-[68px] items-center justify-center rounded-md bg-primary shadow-xs inset-ring inset-ring-(--color-border-primary) *:first:size-[45px] tablet:size-[88px] tablet:rounded-xl tablet:*:first:size-14 print:break-inside-avoid">
      <AppIcon color={color}>{icon}</AppIcon>
      <span className="sr-only">{name}</span>
    </li>
  )
}

type FeaturesIntegrationsSplitProps = React.ComponentProps<"section"> & {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  apps?: Integration[]
}

export function FeaturesIntegrationsSplit({
  badge = "Integrations",
  title = "Get more value from your tools",
  description = "Connect your tools, connect your teams. With over 100 apps already available in our directory, your team’s favorite tools are just a click away.",
  apps = APPS,
  className,
  ...props
}: FeaturesIntegrationsSplitProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:grid desktop:grid-cols-2 desktop:items-center desktop:gap-10xl">
        <div className="flex flex-col gap-5xl">
          <div className="flex flex-col gap-2xl tablet:gap-3xl">
            <div className="flex flex-col items-start gap-2xl tablet:gap-xl">
              <Badge
                type="outline-pill"
                size="md"
                color="brand"
                className="tablet:hidden"
              >
                {badge}
              </Badge>
              <Badge
                type="outline-pill"
                size="lg"
                color="brand"
                className="hidden tablet:inline-flex"
              >
                {badge}
              </Badge>
              <h2 className="text-display-md font-semibold text-primary">
                {title}
              </h2>
            </div>
            <p className="text-lg text-tertiary tablet:text-xl">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-xl tablet:flex-row-reverse tablet:flex-wrap tablet:justify-end">
            <Button size="xl" render={<a href="#integrations" />}>
              All integrations
            </Button>
            <Button
              size="xl"
              hierarchy="secondary"
              iconLeading={<CirclePlayIcon />}
              render={<a href="#demo" />}
            >
              Demo
            </Button>
          </div>
        </div>
        <ul
          aria-label="Integrations"
          className="flex flex-wrap content-center justify-center gap-2xl tablet:gap-5xl desktop:p-5xl"
        >
          {apps.map((app) => (
            <IntegrationTile key={app.name} {...app} />
          ))}
        </ul>
      </div>
    </section>
  )
}
