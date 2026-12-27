import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"

type AssistantGreetingProps = {
  title?: string
  description?: string
  /** center: giữa trang · left: canh trái, cho bảng bên cạnh trang. */
  align?: "center" | "left"
  /** h1 khi màn chào là cả trang, h3 khi nằm trong bảng đã có tiêu đề. */
  as?: "h1" | "h2" | "h3"
}

/** Lời chào khi chưa có hội thoại (Figma Assistant welcome 18369:1971): logomark 32, tiêu đề, mô tả tuỳ chọn. */
export function AssistantGreeting({
  title = "How can I help you today?",
  description,
  align = "center",
  as: Heading = "h1",
}: AssistantGreetingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2xl",
        align === "center" && "items-center text-center"
      )}
    >
      {/* Logo sản phẩm: thay khối này bằng logo thật. */}
      <div
        aria-hidden
        className="flex size-8 items-center justify-center rounded-md bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-5" />
      </div>
      <div className="flex flex-col gap-md">
        <Heading className="text-display-xs font-semibold text-balance text-primary">
          {title}
        </Heading>
        {description ? (
          <p className="text-md text-pretty text-tertiary">{description}</p>
        ) : null}
      </div>
    </div>
  )
}
