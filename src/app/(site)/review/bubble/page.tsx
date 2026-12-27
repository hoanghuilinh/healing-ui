"use client"

import ThumbsUpIcon from "@healing-icons/react/outline/thumbs-up"

import { Bubble, BubbleReaction } from "@/registry/healing/ui/bubble"

import spec from "../../../../../scripts/review/bubble.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/bubble.json.
// Hàng reaction lấy từ set Reaction button 1244:298 (BubbleReaction).
type V = { type?: string; sent?: string; position?: string; count?: string; selected?: string }

export default function BubbleReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-md bg-primary p-xl">
          {(r.variants as V[]).map((v, i) =>
            r.id === "reaction" ? (
              <BubbleReaction key={i} accessibleLabel="Thích" count={v.count === "true" ? 2 : undefined} selected={v.selected === "true"}>
                <ThumbsUpIcon />
              </BubbleReaction>
            ) : (
              <Bubble
                key={i}
                type={v.type as "text" | "media" | "typing"}
                sent={v.sent === "true"}
                position={v.position as "single" | "first" | "middle" | "last"}
                time={"props" in r && r.props?.showTime ? "Time" : undefined}
              >
                {v.type === "media" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/examples/landscape.svg" alt="" width={240} height={160} className="block h-40 w-60 object-cover" />
                ) : v.type === "text" ? (
                  "Message text goes here."
                ) : null}
              </Bubble>
            )
          )}
        </div>
      ))}
    </div>
  )
}
