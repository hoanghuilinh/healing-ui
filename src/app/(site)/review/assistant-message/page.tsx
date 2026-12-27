"use client"

import { AssistantActions, UserActions } from "@/components/AssistantMessageDemos"
import { AssistantMessage } from "@/registry/healing/ui/assistant-message"

import spec from "../../../../../scripts/review/assistant-message.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/assistant-message.json.
export default function AssistantMessageReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-[720px]">
              <AssistantMessage
                from={v.role as "user" | "assistant"}
                status={v.status as "default" | "pending" | "error"}
                onRetry={() => {}}
                actions={v.role === "user" ? <UserActions /> : <AssistantActions />}
              >
                Message text goes here.
              </AssistantMessage>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
