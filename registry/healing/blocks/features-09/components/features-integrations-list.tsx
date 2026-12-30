import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ChatBubbleFillIcon from "@healing-icons/react/fill/chat-bubble"
import DatabaseFillIcon from "@healing-icons/react/fill/database"
import FolderCloudFillIcon from "@healing-icons/react/fill/folder-cloud"
import InboxFillIcon from "@healing-icons/react/fill/inbox"
import NotebookFillIcon from "@healing-icons/react/fill/notebook"
import CheckListFillIcon from "@healing-icons/react/fill/check-list"

import {
  AppIcon,
  type AppIconColor,
} from "@/registry/healing/blocks/features-07/components/app-icon"
import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Link } from "@/registry/healing/ui/link"

// Block features-09 (Figma Features section 1344:104, type integrations-icons-03): chữ đầu căn giữa rộng tối đa 768 (Badge
// outline-pill brand lg, mobile md, cách 16 là tiêu đề, mô tả cách 20, mobile 16), cách 64 (mobile 48) là 6 mục căn giữa:
// ô ứng dụng 64 (mobile 52) có icon ứng dụng 48, cách 16 là tên, mô tả và Link md "View integration" cách 16. Desktop 3 cột
// cách 32, hàng cách 64; tablet 2 cột; mobile xếp dọc cách 40.
// Nội dung mẫu không mang thương hiệu thật: Figma dùng logo công ty hư cấu, code dùng icon và tên chung trên ô màu của Figma.
// Figma chỉ có theme default.

type Integration = {
  name: string
  icon: React.ReactNode
  color: AppIconColor
  description: string
  href?: string
}

const INTEGRATIONS: Integration[] = [
  {
    name: "Docs integration",
    icon: <NotebookFillIcon />,
    color: "violet",
    description:
      "Work faster and smarter by integrating directly with your docs, right in the app.",
  },
  {
    name: "Chat integration",
    icon: <ChatBubbleFillIcon />,
    color: "green",
    description:
      "Work faster and smarter by integrating directly with your chat, right in the app.",
  },
  {
    name: "Drive integration",
    icon: <FolderCloudFillIcon />,
    color: "purple",
    description:
      "Work faster and smarter by integrating directly with your drive, right in the app.",
  },
  {
    name: "Help desk integration",
    icon: <InboxFillIcon />,
    color: "indigo",
    description:
      "Work faster and smarter by integrating directly with your help desk, right in the app.",
  },
  {
    name: "Tracker integration",
    icon: <CheckListFillIcon />,
    color: "blue",
    description:
      "Work faster and smarter by integrating directly with your tracker, right in the app.",
  },
  {
    name: "Storage integration",
    icon: <DatabaseFillIcon />,
    color: "blue",
    description:
      "Work faster and smarter by integrating directly with your storage, right in the app.",
  },
]

type FeaturesIntegrationsListProps = React.ComponentProps<"section"> & {
  badge?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  integrations?: Integration[]
}

export function FeaturesIntegrationsList({
  badge = "Integrations",
  title = "Get more value from your tools",
  description = "Connect your tools, connect your teams. With over 100 apps already available in our directory, your team’s favorite tools are just a click away.",
  integrations = INTEGRATIONS,
  className,
  ...props
}: FeaturesIntegrationsListProps) {
  return (
    <section
      className={cn("bg-primary py-8xl tablet:py-10xl", className)}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-7xl px-2xl tablet:gap-8xl tablet:px-3xl">
        <div className="flex max-w-[768px] flex-col gap-2xl text-center tablet:gap-3xl">
          <div className="flex flex-col items-center gap-2xl">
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
          <p className="text-lg text-tertiary tablet:text-xl">{description}</p>
        </div>
        <ul className="grid w-full gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-8xl desktop:grid-cols-3">
          {integrations.map((item) => (
            <li
              key={item.name}
              className="flex flex-col items-center gap-2xl text-center print:break-inside-avoid"
            >
              <span
                aria-hidden="true"
                className="flex size-[52px] items-center justify-center rounded-md bg-primary shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary) tablet:size-16 tablet:rounded-xl"
              >
                <AppIcon color={item.color}>{item.icon}</AppIcon>
              </span>
              <div className="flex flex-col items-center gap-2xl">
                <div className="flex flex-col gap-xs">
                  <h3 className="text-lg font-semibold text-primary">
                    {item.name}
                  </h3>
                  <p className="text-md text-tertiary">{item.description}</p>
                </div>
                <Link
                  href={item.href ?? "#"}
                  size="md"
                  iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                >
                  View integration
                  <span className="sr-only"> for {item.name}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
