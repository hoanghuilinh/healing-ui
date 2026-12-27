import * as React from "react"
import FaceLaughingIcon from "@healing-icons/react/fill-duo/face-laughing"
import FireIcon from "@healing-icons/react/fill-duo/fire"
import HeartIcon from "@healing-icons/react/fill-duo/heart"
import PartyIcon from "@healing-icons/react/fill-duo/party"
import ThumbsUpIcon from "@healing-icons/react/fill-duo/thumbs-up"

import {
  STICKERS,
  type StickerName,
} from "@/registry/healing/blocks/chat-01/components/conversations"
import { cn } from "@/registry/healing/lib/utils"

// Nhãn dán gửi nhanh, vẽ bằng icon của thư viện để mọi máy hiện giống nhau.

const ICON: Record<StickerName, React.ReactNode> = {
  like: <ThumbsUpIcon />,
  love: <HeartIcon />,
  laugh: <FaceLaughingIcon />,
  party: <PartyIcon />,
  fire: <FireIcon />,
}

export const STICKER_LIST = (Object.keys(STICKERS) as StickerName[]).map(
  (name) => ({ name, label: STICKERS[name], icon: ICON[name] })
)

/** Nhãn dán trong hội thoại: icon 48, không nền. */
export function Sticker({
  name,
  className,
}: {
  name: StickerName
  className?: string
}) {
  return (
    <span
      role="img"
      aria-label={STICKERS[name]}
      className={cn(
        "flex p-xs text-fg-brand-primary [&_svg]:size-12",
        className
      )}
    >
      {ICON[name]}
    </span>
  )
}
