import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import DatabaseIcon from "@healing-icons/react/outline/database"
import FolderCloudIcon from "@healing-icons/react/outline/folder-cloud"
import InboxIcon from "@healing-icons/react/outline/inbox"
import NotebookIcon from "@healing-icons/react/outline/notebook"
import CheckListIcon from "@healing-icons/react/outline/check-list"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Link } from "@/registry/healing/ui/link"

// Block features-09 (Figma Features section 1344:104, type integrations-icons-03): chữ đầu căn giữa rộng tối đa 768 (Badge
// outline-pill brand lg, mobile md, cách 16 là tiêu đề, mô tả cách 20, mobile 16), cách 64 (mobile 48) là 6 mục căn giữa:
// ô ứng dụng 64 (mobile 52) đệm 4 (mobile 2), cách 16 là tên, mô tả và Link md "View integration" cách 16. Desktop 3 cột
// cách 32, hàng cách 64; tablet 2 cột; mobile xếp dọc cách 40.
// Nội dung mẫu không mang thương hiệu thật: Figma dùng logo công ty hư cấu, code dùng icon và tên chung.
// Figma chỉ có theme default.

type Integration = {
  name: string
  icon: React.ReactNode
  description: string
  href?: string
}

const INTEGRATIONS: Integration[] = [
  {
    name: "Docs integration",
    icon: <NotebookIcon />,
    description:
      "Work faster and smarter by integrating directly with your docs, right in the app.",
  },
  {
    name: "Chat integration",
    icon: <ChatBubbleIcon />,
    description:
      "Work faster and smarter by integrating directly with your chat, right in the app.",
  },
  {
    name: "Drive integration",
    icon: <FolderCloudIcon />,
    description:
      "Work faster and smarter by integrating directly with your drive, right in the app.",
  },
  {
    name: "Help desk integration",
    icon: <InboxIcon />,
    description:
      "Work faster and smarter by integrating directly with your help desk, right in the app.",
  },
  {
    name: "Tracker integration",
    icon: <CheckListIcon />,
    description:
      "Work faster and smarter by integrating directly with your tracker, right in the app.",
  },
  {
    name: "Storage integration",
    icon: <DatabaseIcon />,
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
                className="flex size-[52px] rounded-md bg-primary p-xxs shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary) tablet:size-16 tablet:rounded-xl tablet:p-xs"
              >
                <span className="flex size-full items-center justify-center text-fg-secondary [&_svg]:size-6 tablet:[&_svg]:size-7">
                  {item.icon}
                </span>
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
