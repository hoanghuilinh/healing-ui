"use client"

import {
  PromptInput,
  PromptInputAttachButton,
  PromptInputDictation,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  type PromptInputLayout,
  type PromptInputSize,
  type PromptInputVariant,
} from "@/registry/healing/ui/prompt-input"

import spec from "../../../../../scripts/review/prompt-input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/prompt-input.json.
export default function PromptInputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-center gap-md bg-primary p-xl">
          {r.variants.map((v, i) => (
            <div key={i} className="w-[560px]">
              <PromptInput
                layout={v.layout as PromptInputLayout}
                variant={v.style as PromptInputVariant}
                size={v.size as PromptInputSize}
                defaultValue={v.state === "filled" || v.state === "loading" ? "Value" : ""}
                disabled={v.state === "disabled"}
                listening={v.state === "listening"}
              >
                <PromptInputTextarea placeholder="Placeholder" />
                <PromptInputFooter>
                  <PromptInputTools>
                    <PromptInputAttachButton tooltip={false} />
                  </PromptInputTools>
                  {v.state === "listening" ? <PromptInputDictation tooltip={false} /> : null}
                  <PromptInputSubmit tooltip={false} status={v.state === "loading" ? "streaming" : "ready"} />
                </PromptInputFooter>
              </PromptInput>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
