import * as React from "react"
import BoltIcon from "@healing-icons/react/outline/bolt"
import CalendarIcon from "@healing-icons/react/outline/calendar"
import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import CirclePlayIcon from "@healing-icons/react/outline/circle-play"
import DatabaseIcon from "@healing-icons/react/outline/database"
import FolderCloudIcon from "@healing-icons/react/outline/folder-cloud"
import InboxIcon from "@healing-icons/react/outline/inbox"
import NotebookIcon from "@healing-icons/react/outline/notebook"
import CheckListIcon from "@healing-icons/react/outline/check-list"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"

// Block features-07 (Figma Features section 1344:104, type integrations-icons-01): desktop hai cột cách 96, trái là Badge
// outline-pill brand (lg, mobile md) cách 12 (mobile 16) là tiêu đề, mô tả cách 20 (mobile 16), cách 32 là hai Button xl
// (Demo secondary có icon phát, All integrations primary; mobile xếp dọc full width, primary lên trước). Phải là 8 ô ứng dụng
// 88 (mobile 68) đệm 4 (mobile 2), viền border-primary, bóng skeuomorphic, cách 32 (mobile 16), căn giữa.
// Nội dung mẫu không mang thương hiệu thật: Figma dùng logo công ty hư cấu, code dùng icon và tên chung.
// Figma chỉ có theme default.

export type Integration = { name: string; icon: React.ReactNode }

const APPS: Integration[] = [
  { name: "Docs", icon: <NotebookIcon /> },
  { name: "Chat", icon: <ChatBubbleIcon /> },
  { name: "Drive", icon: <FolderCloudIcon /> },
  { name: "Help desk", icon: <InboxIcon /> },
  { name: "Tracker", icon: <CheckListIcon /> },
  { name: "Storage", icon: <DatabaseIcon /> },
  { name: "Automation", icon: <BoltIcon /> },
  { name: "Calendar", icon: <CalendarIcon /> },
]

export function IntegrationTile({ name, icon }: Integration) {
  return (
    <li className="flex size-[68px] rounded-md bg-primary p-xxs shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary) tablet:size-[88px] tablet:rounded-xl tablet:p-xs print:break-inside-avoid">
      <span
        aria-hidden="true"
        className="flex size-full items-center justify-center text-fg-secondary [&_svg]:size-8 tablet:[&_svg]:size-10"
      >
        {icon}
      </span>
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
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-7xl px-2xl tablet:px-3xl desktop:flex-row desktop:items-center desktop:gap-10xl">
        <div className="flex flex-1 flex-col gap-5xl">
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
          <div className="flex flex-col gap-xl tablet:flex-row-reverse tablet:justify-end">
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
          className="flex flex-1 flex-wrap content-center justify-center gap-2xl tablet:gap-5xl desktop:p-5xl"
        >
          {apps.map((app) => (
            <IntegrationTile key={app.name} {...app} />
          ))}
        </ul>
      </div>
    </section>
  )
}
