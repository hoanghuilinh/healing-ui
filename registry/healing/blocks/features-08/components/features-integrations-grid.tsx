import * as React from "react"
import BoltFillIcon from "@healing-icons/react/fill/bolt"
import CalendarFillIcon from "@healing-icons/react/fill/calendar"
import ChartBarFillIcon from "@healing-icons/react/fill/chart-bar"
import ChatBubbleFillIcon from "@healing-icons/react/fill/chat-bubble"
import ClipboardListFillIcon from "@healing-icons/react/fill/clipboard-list"
import CodeFillIcon from "@healing-icons/react/fill/code"
import CreditCardFillIcon from "@healing-icons/react/fill/credit-card"
import DatabaseFillIcon from "@healing-icons/react/fill/database"
import EnvelopeFillIcon from "@healing-icons/react/fill/envelope"
import FolderCloudFillIcon from "@healing-icons/react/fill/folder-cloud"
import InboxFillIcon from "@healing-icons/react/fill/inbox"
import NotebookFillIcon from "@healing-icons/react/fill/notebook"
import PenNibFillIcon from "@healing-icons/react/fill/pen-nib"
import PhoneFillIcon from "@healing-icons/react/fill/phone"
import CheckListFillIcon from "@healing-icons/react/fill/check-list"
import VideoFillIcon from "@healing-icons/react/fill/video"

import {
  AppIcon,
  type AppIconColor,
} from "@/registry/healing/blocks/features-07/components/app-icon"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block features-08 (Figma Features section 1344:104, type integrations-icons-02): chữ đầu căn giữa rộng tối đa 768
// (subheading brand, tiêu đề, mô tả), cách 64 (mobile 48) là 16 ô ứng dụng 88 (mobile 68) cách 32 (mobile 16) trong khung
// 1024 (desktop 8 ô một hàng, mobile 4), cách 64 (mobile 48) là Button xl primary "All integrations" căn giữa.
// Nội dung mẫu không mang thương hiệu thật: Figma dùng logo công ty hư cấu, code dùng icon và tên chung trên ô màu
// của Figma. Figma chỉ có theme default.

type Integration = {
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
  { name: "Design", icon: <PenNibFillIcon />, color: "black" },
  { name: "Mail", icon: <EnvelopeFillIcon />, color: "blue" },
  { name: "Meetings", icon: <VideoFillIcon />, color: "blue" },
  { name: "Analytics", icon: <ChartBarFillIcon />, color: "indigo" },
  { name: "Code", icon: <CodeFillIcon />, color: "sky" },
  { name: "Payments", icon: <CreditCardFillIcon />, color: "blue" },
  { name: "Forms", icon: <ClipboardListFillIcon />, color: "blue" },
  { name: "Calls", icon: <PhoneFillIcon />, color: "black" },
]

function IntegrationGridTile({ name, icon, color }: Integration) {
  return (
    <li className="flex size-[68px] items-center justify-center rounded-md bg-primary shadow-xs inset-ring inset-ring-(--color-border-primary) *:first:size-[45px] tablet:size-[88px] tablet:rounded-xl tablet:*:first:size-14 print:break-inside-avoid">
      <AppIcon color={color}>{icon}</AppIcon>
      <span className="sr-only">{name}</span>
    </li>
  )
}

type FeaturesIntegrationsGridProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  apps?: Integration[]
}

export function FeaturesIntegrationsGrid({
  subheading = "Integrations",
  title = "Get more value from your tools",
  description = "Connect your tools, connect your teams. With over 200 apps already available in our directory, your team’s favorite tools are just a click away.",
  apps = APPS,
  className,
  ...props
}: FeaturesIntegrationsGridProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col gap-xl">
            <p className="text-sm font-semibold text-brand-secondary tablet:text-md">
              {subheading}
            </p>
            <h2 className="text-display-md font-semibold text-primary">
              {title}
            </h2>
          </div>
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ul
          aria-label="Integrations"
          className="flex max-w-[1024px] flex-wrap justify-center gap-2xl tablet:gap-5xl"
        >
          {apps.map((app) => (
            <IntegrationGridTile key={app.name} {...app} />
          ))}
        </ul>
        <Button size="xl" render={<a href="#integrations" />}>
          All integrations
        </Button>
      </div>
    </section>
  )
}
