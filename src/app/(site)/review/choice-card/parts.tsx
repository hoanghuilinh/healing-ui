import RocketIcon from "@healing-icons/react/outline/rocket"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Link } from "@/registry/healing/ui/link"
import { PaymentMethodIcon } from "@/registry/healing/ui/payment-method-icon"

type Size = "sm" | "md"

// Phần thêm của từng type trong ba set thẻ chọn (Radio card, Checkbox card, Switch card); chữ như Figma.
const DESC =
  "Description text goes here. It can wrap onto more lines when it needs more room."

/** Prop của ChoiceCard cho một biến thể type × size. */
export function cardProps(type: string, size: Size) {
  const icon = (
    <FeaturedIcon size={size} type="modern" color="gray">
      <RocketIcon />
    </FeaturedIcon>
  )
  const base = {
    size,
    title: "Title",
    subtext: "Subtext",
    description: DESC,
  } as const
  switch (type) {
    case "icon-simple":
      return { ...base, icon }
    case "avatar":
      return {
        ...base,
        icon: (
          <Avatar size={size === "sm" ? "md" : "lg"}>
            <AvatarImage src="/examples/avatar-1.svg" alt="" />
            <AvatarFallback>OR</AvatarFallback>
          </Avatar>
        ),
      }
    case "payment-icon":
      return {
        ...base,
        subtext: undefined,
        icon: <PaymentMethodIcon size="md" />,
        children: (
          <span className="flex gap-xl">
            <Link hierarchy="gray">Edit</Link>
            <Link hierarchy="gray">Remove</Link>
          </span>
        ),
      }
    case "media":
      return { ...base, media: <span /> }
    case "icon-card":
      return {
        ...base,
        layout: "stacked" as const,
        subtext: undefined,
        icon,
        badge: (
          <Badge type="modern" size={size} color="success" dot>
            Label
          </Badge>
        ),
        description: (
          <span
            className={
              size === "md" ? "flex flex-col gap-md" : "flex flex-col gap-xs"
            }
          >
            <span className="flex items-end gap-xs">
              <span
                className={
                  size === "md"
                    ? "text-display-md font-semibold text-secondary"
                    : "text-display-sm font-semibold text-secondary"
                }
              >
                Price
              </span>
              <span>Period</span>
            </span>
            <span>{DESC}</span>
          </span>
        ),
      }
    default:
      return base
  }
}
