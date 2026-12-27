import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { ChatDemo, LayoutDemo, StatesDemo, VariantsDemo } from "@/components/PromptInputDemos"
import { docMetadata } from "@/lib/page-metadata"
import { PROMPT_INPUT_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/prompt-input")

const ROOT_PROPS = [
  ["layout", "stacked (chữ trên, nút dưới) · inline (một hàng bo tròn, gõ nhiều dòng thì cao dần, nút ở đáy)", "stacked"],
  ["variant", "outline · gray · elevated · glass (Figma style)", "outline"],
  ["size", "md (nút 36, Text md) · lg (nút 40, Text lg)", "md"],
  ["value, defaultValue, onValueChange", "chữ trong ô", ""],
  ["onSubmit", "(text, event): Enter hoặc nút gửi; chữ đã cắt khoảng trắng, không gọi khi rỗng", ""],
  ["clearOnSubmit", "xoá chữ sau khi gửi (khi không điều khiển value)", "true"],
  ["disabled", "khoá cả ô, mờ 50%", "false"],
  ["listening, statusText", "đang nghe giọng nói: ô hiện statusText, báo aria-live", 'false, "Listening…"'],
  ["hint", "dòng gợi ý dưới ô", ""],
  ["fieldClassName", "lớp cho khung ô", ""],
] as const
const TEXTAREA_PROPS = [
  ["placeholder", "chữ mờ", '"Ask anything…"'],
  ["rows", "số dòng tối thiểu; chữ dài hơn thì ô cao thêm, tới 240 px thì cuộn", "2 (stacked), 1 (inline)"],
  ["aria-label", "tên đọc", '"Message"'],
] as const
const SUBMIT_PROPS = [
  ["status", "ready · streaming (thành nút Dừng)", "ready"],
  ["onStop", "bấm Dừng khi streaming", ""],
  ["accessibleLabel, stopLabel", "tên đọc", '"Send message", "Stop generating"'],
] as const
const BUTTON_PROPS = [
  ["icon, accessibleLabel", "như Icon button; cỡ theo ô, hierarchy mặc định tertiary", ""],
  ["PromptInputAttachButton", "nút paperclip \"Attach file\"", ""],
  ["PromptInputDictation", "nút mic \"Voice input\"; listening thì thành nút dừng secondary \"Stop voice input\"", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import {
  PromptInput,
  PromptInputAttachButton,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/components/ui/prompt-input"

export function Composer() {
  const [status, setStatus] = React.useState<"ready" | "streaming">("ready")

  return (
    <PromptInput
      hint="AI can make mistakes."
      onSubmit={(text) => {
        console.log("Gửi", text)
        setStatus("streaming")
      }}
    >
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputAttachButton onClick={() => console.log("Chọn tệp")} />
        </PromptInputTools>
        <PromptInputSubmit status={status} onStop={() => setStatus("ready")} />
      </PromptInputFooter>
    </PromptInput>
  )
}`

const COMPOSITION = `PromptInput (form: layout, variant, size, listening, hint)
├── PromptInputTextarea (Enter gửi, Shift+Enter xuống dòng)
└── PromptInputFooter
    ├── PromptInputTools (slot tools: PromptInputAttachButton, PromptInputButton, Toggle…)
    ├── PromptInputButton · PromptInputDictation (tuỳ chọn; model picker: Menu + Button tertiary)
    └── PromptInputSubmit (Send · Stop)`

const COMPARE: readonly ComparisonItem[] = [
  ["prompt-input", "nhập câu hỏi hoặc lệnh gửi cho AI, nhắn tin trong khung chat."],
  ["textarea", "trường form nhiều dòng, gửi cùng form."],
  ["search-bar", "tìm kiếm đầu màn hình mobile."],
]

export default function PromptInputPage() {
  return (
    <ComponentDoc
      slug="prompt-input"
      status="Stable"
      figmaNodeId="17011-1433"
      description={<p>Ô nhập lời nhắc cho trợ lý AI hoặc khung chat: vùng chữ tự giãn, công cụ bên trái, nút giọng nói, nút gửi (thành nút Dừng khi AI đang trả lời).</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khung là form; vùng chữ là textarea tên mặc định &quot;Message&quot;. Enter gửi, Shift+Enter xuống dòng (ghi trong hint nếu người dùng mới).</li>
          <li>Nút icon có tên: Attach file, Voice input, Send message, Stop generating, Stop voice input.</li>
          <li>Nút gửi khoá khi ô rỗng hoặc đang nghe. Khi đang trả lời, nút Dừng vẫn focus được; vùng kết quả nên là aria-live=polite, không cướp focus.</li>
          <li>listening: báo statusText qua aria-live=polite.</li>
          <li>Chữ đang gõ đọc và canh theo ngôn ngữ của nó (tiếng Ả Rập từ phải sang trái), không theo trang; ô còn trống thì con trỏ đứng ở đầu dòng của trang.</li>
          <li>Focus: viền border-brand 2 px và vòng focus ở mọi style. glass phụ thuộc nền phía sau; gray không viền (nhận diện bằng chữ gợi ý và nút).</li>
        </>
      }
      comparison={<ComparisonList current="prompt-input" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="chat" title="Gửi lời nhắc" note="Thử Enter, Shift+Enter, nút mic và nút Dừng.">
            <ChatDemo />
          </Section>
          <Section level={3} id="variants" title="Style" note="outline, gray (trên nền bg-primary), elevated (nổi trên nội dung), glass (trên ảnh, nền màu).">
            <VariantsDemo />
          </Section>
          <Section level={3} id="layout" title="Layout và size" note="inline md cao 56, lg cao 64; stacked lg đệm 16, chữ Text lg.">
            <LayoutDemo />
          </Section>
          <Section level={3} id="states" title="Trạng thái" note="disabled, đang trả lời (Stop), đang nghe (Listening…).">
            <StatesDemo />
          </Section>
        </>
      }
      api={[
        { name: "PromptInput", rows: ROOT_PROPS },
        { name: "PromptInputTextarea", rows: TEXTAREA_PROPS },
        { name: "PromptInputSubmit", rows: SUBMIT_PROPS },
        { name: "PromptInputButton", rows: BUTTON_PROPS },
      ]}
      shadcnMap={PROMPT_INPUT_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn ghép ô nhập lời nhắc từ Input group, Attachment, Dropdown menu (mẫu Prompt Input của AI Elements). Healing làm sẵn thành component theo Figma: form, ô tự cao theo chữ, chân, nút gửi và dừng, nút đọc.</li>
          <li>Tệp đính kèm (Figma Prompt attachment) là component Attachment, đặt trước ô nhập (xem trang Attachment, mục Trong Prompt input).</li>
        </>
      }
      figmaDiff={
        <>
          <li>style là variant (tránh trùng style của React). state hover, focused là CSS; filled, placeholder là ô có hoặc không có chữ; loading là status=&quot;streaming&quot; của nút gửi.</li>
          <li>inline: bo 32 thay cho full, một dòng trông như nhau; gõ nhiều dòng thì góc vẫn gọn và nút nằm ở đáy (Figma chỉ vẽ một dòng).</li>
          <li>showDictation, showEmoji, showModelPicker: thả nút vào Footer thay vì bật tắt.</li>
        </>
      }
    />
  )
}
