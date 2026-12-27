"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import PenIcon from "@healing-icons/react/outline/pen"
import PenWritingIcon from "@healing-icons/react/outline/pen-writing"
import TextAlignLeftIcon from "@healing-icons/react/outline/text-align-left"

import { AssistantGreeting } from "@/registry/healing/blocks/assistant-01/components/assistant-greeting"
import { AssistantPrompt } from "@/registry/healing/blocks/assistant-01/components/assistant-prompt"
import { AssistantTurns } from "@/registry/healing/blocks/assistant-01/components/assistant-turns"
import { hasHover } from "@/registry/healing/blocks/assistant-01/components/has-hover"
import type { useAssistant } from "@/registry/healing/blocks/assistant-01/components/use-assistant"
import {
  EMPTY_DRAFT,
  type Draft,
} from "@/registry/healing/blocks/chat-01/components/picked-files"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import { SuggestionChip } from "@/registry/healing/ui/chip"
import {
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/healing/ui/drawer"
import { MessageScrollerProvider } from "@/registry/healing/ui/message-scroller"

// Ruột của bảng trợ lý (Figma Assistant welcome 18369:1971, align left), đặt trong DrawerPanel hoặc DrawerContent.
// Ô lời nhắc luôn ở đáy nên không đổi chỗ khi lời chào thành hội thoại.

/** Bấm là gửi luôn: câu đã đủ ý vì trợ lý biết trang đang mở. */
const REQUESTS = [
  { text: "Summarize this page", icon: <TextAlignLeftIcon /> },
  { text: "List open questions", icon: <CircleQuestionIcon /> },
  { text: "Draft a team update", icon: <PenIcon /> },
]

type AssistantPanelProps = {
  /** Ô lời nhắc. */
  ref: React.RefObject<HTMLTextAreaElement | null>
  assistant: ReturnType<typeof useAssistant>
  draft: Draft
  onDraftChange: (draft: Draft) => void
}

export function AssistantPanel({
  ref,
  assistant: { turns, busy, ask, retry, stop, reset },
  draft,
  onDraftChange,
}: AssistantPanelProps) {
  const started = turns.length > 0

  return (
    <>
      <DrawerHeader
        actions={
          started ? (
            <ButtonUtility
              size="3xs"
              hierarchy="tertiary"
              icon={<PenWritingIcon />}
              accessibleLabel="New chat"
              onClick={() => {
                flushSync(() => {
                  reset()
                  onDraftChange(EMPTY_DRAFT)
                })
                ref.current?.focus()
              }}
            />
          ) : null
        }
      >
        <DrawerTitle>Assistant</DrawerTitle>
      </DrawerHeader>
      {started ? (
        <MessageScrollerProvider>
          <AssistantTurns align="left" turns={turns} onRetry={retry} />
        </MessageScrollerProvider>
      ) : (
        <DrawerBody className="p-3xl tablet:p-3xl">
          <AssistantGreeting
            align="left"
            as="h3"
            description="Ask about this page, or start with a suggestion."
          />
          <div
            role="group"
            aria-label="Suggestions"
            className="flex flex-wrap gap-md"
          >
            {REQUESTS.map(({ text, icon }) => (
              <SuggestionChip
                key={text}
                size="sm"
                icon={icon}
                onClick={() => {
                  ask({ text, files: [] })
                  if (hasHover()) ref.current?.focus()
                }}
              >
                {text}
              </SuggestionChip>
            ))}
          </div>
        </DrawerBody>
      )}
      <div className="px-3xl pb-3xl">
        <AssistantPrompt
          ref={ref}
          placeholder="Ask about this page…"
          draft={draft}
          onDraftChange={onDraftChange}
          busy={busy}
          onSubmit={() => {
            ask(draft)
            onDraftChange(EMPTY_DRAFT)
          }}
          onStop={stop}
          hint={
            started
              ? "The assistant can make mistakes. Check important answers."
              : undefined
          }
        />
      </div>
    </>
  )
}
