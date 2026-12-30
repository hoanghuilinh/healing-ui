import * as React from "react"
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

// Block features-10 (Figma Features section 1344:104, type integrations-icons-04): chữ đầu căn giữa như features-08
// (subheading brand), cách 64 (mobile 48) là 6 thẻ nền bg-secondary bo 16, đệm 24, chữ căn giữa (tên, mô tả cách 4).
// Ô ứng dụng 64 (mobile 52) nằm giữa mép trên thẻ (nhô lên một nửa); thẻ chừa 24 phía trên cho phần nhô.
// Desktop 3 cột cách 32, hàng cách 64; tablet 2 cột; mobile xếp dọc cách 40.
// Nội dung mẫu không mang thương hiệu thật: Figma dùng logo công ty hư cấu, code dùng icon và tên chung trên ô màu
// của Figma. Figma chỉ có theme default.

type Integration = {
  name: string
  icon: React.ReactNode
  color: AppIconColor
  description: string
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

type FeaturesIntegrationsCardsProps = React.ComponentProps<"section"> & {
  subheading?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  integrations?: Integration[]
}

export function FeaturesIntegrationsCards({
  subheading = "Integrations",
  title = "Get more value from your tools",
  description = "Connect your tools, connect your teams. With over 100 apps already available in our directory, your team’s favorite tools are just a click away.",
  integrations = INTEGRATIONS,
  className,
  ...props
}: FeaturesIntegrationsCardsProps) {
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
        <ul className="grid w-full gap-6xl tablet:grid-cols-2 tablet:gap-x-5xl tablet:gap-y-8xl desktop:grid-cols-3">
          {integrations.map((item) => (
            <li
              key={item.name}
              className="pt-4xl print:break-inside-avoid tablet:print:pt-5xl"
            >
              <div className="relative flex h-full flex-col gap-xs rounded-2xl bg-secondary px-4xl pt-[42px] pb-4xl text-center forced-edge tablet:pt-[52px] tablet:pb-5xl print:break-inside-avoid">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 flex size-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-primary shadow-xs-skeuomorphic inset-ring inset-ring-(--color-border-primary) tablet:size-16 tablet:rounded-xl"
                >
                  <AppIcon color={item.color}>{item.icon}</AppIcon>
                </span>
                <h3 className="text-lg font-semibold text-primary">
                  {item.name}
                </h3>
                <p className="text-md text-tertiary">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
