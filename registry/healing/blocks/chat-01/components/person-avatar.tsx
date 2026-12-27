import UsersIcon from "@healing-icons/react/outline/users"

import { initials } from "@/registry/healing/blocks/chat-01/components/names"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  type AvatarSize,
} from "@/registry/healing/ui/avatar"

/** Ảnh đại diện của một người (chữ viết tắt, chấm xanh khi trực tuyến) hoặc của nhóm. Có ảnh thật thì thêm AvatarImage. */
export function PersonAvatar({
  name,
  group = false,
  online = false,
  size = "md",
}: {
  name: string
  group?: boolean
  online?: boolean
  size?: AvatarSize
}) {
  return (
    <Avatar size={size}>
      <AvatarFallback className="[&_svg]:size-1/2">
        {group ? <UsersIcon aria-hidden /> : initials(name)}
      </AvatarFallback>
      {online ? <AvatarBadge status="online" /> : null}
    </Avatar>
  )
}
