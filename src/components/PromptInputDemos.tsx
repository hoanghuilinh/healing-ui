"use client"

import * as React from "react"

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

/** Gửi lời nhắc: Enter gửi, Shift+Enter xuống dòng; trả lời giả 2 giây, bấm Dừng để ngắt; mic bật chế độ nghe. */
export function ChatDemo() {
  const [messages, setMessages] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const [listening, setListening] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <div className="flex w-full max-w-(--width-xl) flex-col gap-xl">
      <ul aria-label="Tin đã gửi" aria-live="polite" className="flex flex-col gap-md text-md text-secondary">
        {messages.map((m, i) => (
          <li key={i} className="self-end rounded-xl bg-secondary px-xl py-md whitespace-pre-wrap">
            {m}
          </li>
        ))}
      </ul>
      <PromptInput
        listening={listening}
        hint="AI can make mistakes. Check important info."
        onSubmit={(text) => {
          setMessages((m) => [...m, text])
          setStreaming(true)
          timer.current = setTimeout(() => setStreaming(false), 2000)
        }}
      >
        <PromptInputTextarea />
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputAttachButton />
          </PromptInputTools>
          <PromptInputDictation onClick={() => setListening((l) => !l)} />
          <PromptInputSubmit
            status={streaming ? "streaming" : "ready"}
            onStop={() => {
              clearTimeout(timer.current)
              setStreaming(false)
            }}
          />
        </PromptInputFooter>
      </PromptInput>
    </div>
  )
}

function Sample({ layout, variant, size, value, label }: { layout: PromptInputLayout; variant: PromptInputVariant; size: PromptInputSize; value?: string; label: string }) {
  return (
    <PromptInput layout={layout} variant={variant} size={size} defaultValue={value} aria-label={label}>
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputAttachButton />
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  )
}

/** Bốn style trên nền phù hợp (glass trên nền màu). */
export function VariantsDemo() {
  return (
    <div className="grid w-full gap-xl desktop:grid-cols-2">
      {(["outline", "gray", "elevated", "glass"] as const).map((variant) => (
        <div key={variant} className={variant === "glass" ? "rounded-xl bg-brand-solid p-xl" : "p-xl"}>
          <Sample layout="stacked" variant={variant} size="md" value="Value" label={`Style ${variant}`} />
        </div>
      ))}
    </div>
  )
}

/** inline: một hàng bo tròn; md cao 56, lg cao 64. */
export function LayoutDemo() {
  return (
    <div className="flex w-full max-w-(--width-xl) flex-col gap-xl">
      <Sample layout="inline" variant="outline" size="md" label="Inline md" />
      <Sample layout="inline" variant="outline" size="lg" value="Value" label="Inline lg" />
      <Sample layout="stacked" variant="outline" size="lg" value="Value" label="Stacked lg" />
    </div>
  )
}

/** disabled, đang trả lời (nút Dừng), đang nghe. */
export function StatesDemo() {
  return (
    <div className="flex w-full max-w-(--width-xl) flex-col gap-xl">
      <PromptInput disabled aria-label="Disabled">
        <PromptInputTextarea />
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputAttachButton />
          </PromptInputTools>
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
      <PromptInput defaultValue="Value" aria-label="Streaming">
        <PromptInputTextarea />
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputAttachButton />
          </PromptInputTools>
          <PromptInputSubmit status="streaming" onStop={() => {}} />
        </PromptInputFooter>
      </PromptInput>
      <PromptInput listening aria-label="Listening">
        <PromptInputTextarea />
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputAttachButton />
          </PromptInputTools>
          <PromptInputDictation onClick={() => {}} />
          <PromptInputSubmit />
        </PromptInputFooter>
      </PromptInput>
    </div>
  )
}
