import * as React from "react"
import {
  BoltIcon,
  CalendarIcon,
  ChartBarIcon,
  ChatBubbleIcon,
  ClipboardListIcon,
  CodeIcon,
  CreditCardIcon,
  DatabaseIcon,
  EnvelopeIcon,
  FolderCloudIcon,
  InboxIcon,
  NotebookIcon,
  PenNibIcon,
  PhoneIcon,
  CheckListIcon,
  VideoIcon,
} from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"

// Block features-08 (Figma Features section 1344:104, type integrations-icons-02): chữ đầu căn giữa rộng tối đa 768
// (subheading brand, tiêu đề, mô tả), cách 64 (mobile 48) là 16 ô ứng dụng 88 (mobile 68) cách 32 (mobile 16) trong khung
// 1024 (desktop 8 ô một hàng, mobile 4), cách 64 (mobile 48) là Button xl primary "All integrations" căn giữa.
// Nội dung mẫu không mang thương hiệu thật (FB-112): Figma dùng logo công ty hư cấu, code dùng icon và tên chung. Figma chỉ có theme default.

type Integration = { name: string; icon: React.ReactNode }

const APPS: Integration[] = [
  { name: "Docs", icon: <NotebookIcon /> },
  { name: "Chat", icon: <ChatBubbleIcon /> },
  { name: "Drive", icon: <FolderCloudIcon /> },
  { name: "Help desk", icon: <InboxIcon /> },
  { name: "Tracker", icon: <CheckListIcon /> },
  { name: "Storage", icon: <DatabaseIcon /> },
  { name: "Automation", icon: <BoltIcon /> },
  { name: "Calendar", icon: <CalendarIcon /> },
  { name: "Design", icon: <PenNibIcon /> },
  { name: "Mail", icon: <EnvelopeIcon /> },
  { name: "Meetings", icon: <VideoIcon /> },
  { name: "Analytics", icon: <ChartBarIcon /> },
  { name: "Code", icon: <CodeIcon /> },
  { name: "Payments", icon: <CreditCardIcon /> },
  { name: "Forms", icon: <ClipboardListIcon /> },
  { name: "Calls", icon: <PhoneIcon /> },
]

function IntegrationGridTile({ name, icon }: Integration) {
  return (
    <li className="flex size-[68px] rounded-md bg-primary p-xxs shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary) tablet:size-[88px] tablet:rounded-xl tablet:p-xs">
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
