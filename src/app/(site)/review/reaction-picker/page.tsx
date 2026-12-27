"use client"

import FaceLaughingIcon from "@healing-icons/react/outline/face-laughing"
import FaceSadIcon from "@healing-icons/react/outline/face-sad"
import FireIcon from "@healing-icons/react/outline/fire"
import HeartIcon from "@healing-icons/react/outline/heart"
import PartyIcon from "@healing-icons/react/outline/party"
import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { BubbleReactionPicker, BubbleReactionPickerItem } from "@/registry/healing/ui/bubble"

import spec from "../../../../../scripts/review/reaction-picker.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/reaction-picker.json.
// hover, focused là trạng thái thật: hàng items ép :hover và :focus-visible bằng lớp tĩnh tương đương.
const ICONS = [ThumbsUpIcon, HeartIcon, FaceLaughingIcon, FaceSadIcon, FireIcon, PartyIcon]
const STATE: Record<string, string> = { hover: "bg-primary-hover", focused: "shadow-focus-ring" }

export default function ReactionPickerReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {r.id === "picker" ? (
            <BubbleReactionPicker onAddReaction={() => {}}>
              {ICONS.map((Icon, i) => (
                <BubbleReactionPickerItem key={i} accessibleLabel={`Cảm xúc ${i + 1}`}>
                  <Icon />
                </BubbleReactionPickerItem>
              ))}
            </BubbleReactionPicker>
          ) : (
            <BubbleReactionPicker className="h-auto gap-md rounded-none bg-transparent p-0 shadow-none inset-ring-0">
              {(r.variants as { state?: string }[]).map((v, i) => (
                <BubbleReactionPickerItem
                  key={i}
                  accessibleLabel={v.state ?? ""}
                  selected={v.state === "selected"}
                  className={STATE[v.state ?? ""]}
                >
                  <HeartIcon />
                </BubbleReactionPickerItem>
              ))}
            </BubbleReactionPicker>
          )}
        </div>
      ))}
    </div>
  )
}
