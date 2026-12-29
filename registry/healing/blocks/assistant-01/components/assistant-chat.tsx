"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import ImageIcon from "@healing-icons/react/outline/image"
import PenIcon from "@healing-icons/react/outline/pen"
import PenWritingIcon from "@healing-icons/react/outline/pen-writing"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"

import { AssistantGreeting } from "@/registry/healing/blocks/assistant-01/components/assistant-greeting"
import { AssistantPrompt } from "@/registry/healing/blocks/assistant-01/components/assistant-prompt"
import { AssistantTurns } from "@/registry/healing/blocks/assistant-01/components/assistant-turns"
import { useAssistant } from "@/registry/healing/blocks/assistant-01/components/use-assistant"
import {
  EMPTY_DRAFT,
  pickFiles,
  type Draft,
} from "@/registry/healing/blocks/chat-01/components/picked-files"
import { OWN_NAME, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { SuggestionChip } from "@/registry/healing/ui/chip"
import { MessageScrollerProvider } from "@/registry/healing/ui/message-scroller"

// Trợ lý AI chiếm cả trang: màn chào canh giữa (Figma Assistant welcome 18369:1971, align center); gửi câu đầu tiên thì ô lời nhắc
// xuống đáy và hội thoại hiện phía trên. Trang chỉ có mỗi khung này thì thêm autoFocus cho ô lời nhắc trên máy tính.

/** Bấm vào thì điền phần mở đầu, người dùng viết tiếp. Mục có pickImage thì mở hộp chọn ảnh trước. */
const STARTERS = [
  { label: "Help me write", icon: <PenIcon />, text: "Help me write " },
  { label: "Learn about", icon: <BookOpenIcon />, text: "Teach me about " },
  {
    label: "Analyze image",
    icon: <ImageIcon />,
    text: "What can you tell me about this image?",
    pickImage: true,
  },
  {
    label: "Summarize text",
    icon: <TextAlignLeftIcon />,
    text: "Summarize this text: ",
  },
]

export function AssistantChat() {
  const { turns, busy, ask, retry, stop, reset } = useAssistant()
  const [draft, setDraft] = React.useState(EMPTY_DRAFT)
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const imageRef = React.useRef<HTMLInputElement>(null)
  const first = turns[0]
  const started = first !== undefined

  /** Điền ô lời nhắc rồi đưa con trỏ về cuối câu. */
  function fill(next: Draft) {
    flushSync(() => setDraft(next))
    const input = inputRef.current!
    input.focus()
    input.setSelectionRange(next.text.length, next.text.length)
  }

  return (
    // In ra giấy: hết cả hội thoại, không có ô lời nhắc.
    <div className="flex h-dvh min-h-120 flex-col bg-primary print:h-auto">
      {started ? (
        <>
          <header className="flex h-14 shrink-0 items-center gap-xl border-b border-secondary px-2xl">
            <h1
              dir="auto"
              className={cn(
                OWN_NAME,
                "min-w-0 flex-1 text-sm font-semibold text-primary"
              )}
              onPointerEnter={titleWhenCut}
            >
              {first.prompt}
            </h1>
            <Button
              size="xs"
              hierarchy="tertiary"
              iconLeading={<PenWritingIcon />}
              onClick={() => {
                reset()
                fill(EMPTY_DRAFT)
              }}
            >
              New chat
            </Button>
          </header>
          <MessageScrollerProvider>
            <AssistantTurns turns={turns} onRetry={retry} />
          </MessageScrollerProvider>
        </>
      ) : null}
      {/* Ô lời nhắc giữ nguyên một chỗ trong cây React nên không mất focus khi màn chào thành hội thoại. */}
      <div
        className={cn(
          "mx-auto flex w-full max-w-180 flex-col gap-3xl px-2xl",
          started ? "pb-2xl print:hidden" : "my-auto py-5xl"
        )}
      >
        {started ? null : <AssistantGreeting />}
        <AssistantPrompt
          ref={inputRef}
          draft={draft}
          onDraftChange={setDraft}
          busy={busy}
          onSubmit={() => {
            ask(draft)
            setDraft(EMPTY_DRAFT)
          }}
          onStop={stop}
          hint={
            started
              ? "The assistant can make mistakes. Check important answers."
              : undefined
          }
        />
        {started ? null : (
          <div
            role="group"
            aria-label="Suggestions"
            className="flex flex-wrap justify-center gap-md"
          >
            {STARTERS.map(({ label, icon, text, pickImage }) => (
              <SuggestionChip
                key={label}
                size="sm"
                icon={icon}
                onClick={() =>
                  pickImage
                    ? imageRef.current?.click()
                    : fill({ ...draft, text })
                }
              >
                {label}
              </SuggestionChip>
            ))}
            <input
              ref={imageRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => {
                const files = pickFiles(event.target.files ?? [])
                event.target.value = ""
                if (files.length === 0) return
                fill({
                  text: STARTERS.find((s) => s.pickImage)!.text,
                  files: [...draft.files, ...files],
                })
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
