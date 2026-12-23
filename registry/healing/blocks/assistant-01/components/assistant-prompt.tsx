"use client"

import * as React from "react"

import { hasHover } from "@/registry/healing/blocks/assistant-01/components/has-hover"
import {
  pickFiles,
  type Draft,
} from "@/registry/healing/blocks/chat-01/components/picked-files"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import {
  PromptInput,
  PromptInputAttachButton,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/registry/healing/ui/prompt-input"

// Ô lời nhắc của trợ lý: một hàng bo tròn, có tệp đính kèm thì tệp lên trên và ô thành hai tầng. Dán ảnh vào ô cũng được.

type AssistantPromptProps = {
  ref?: React.Ref<HTMLTextAreaElement>
  draft: Draft
  onDraftChange: (draft: Draft) => void
  /** Đang trả lời: nút gửi thành nút Dừng. */
  busy: boolean
  onSubmit: () => void
  onStop: () => void
  placeholder?: string
  hint?: string
}

export function AssistantPrompt({
  ref,
  draft,
  onDraftChange,
  busy,
  onSubmit,
  onStop,
  placeholder = "Ask anything…",
  hint,
}: AssistantPromptProps) {
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const fileRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => inputRef.current!, [])
  const { text, files } = draft

  function attach(list: Iterable<File>) {
    const picked = pickFiles(list)
    if (picked.length === 0) return
    onDraftChange({ text, files: [...files, ...picked] })
    inputRef.current?.focus()
  }

  return (
    <PromptInput
      layout={files.length > 0 ? "stacked" : "inline"}
      variant="gray"
      value={text}
      onValueChange={(value) => onDraftChange({ text: value, files })}
      onSubmit={() => {
        // Đang trả lời thì Enter chưa gửi, chữ vẫn còn trong ô.
        if (!busy) onSubmit()
      }}
      hint={hint}
    >
      {files.length > 0 ? (
        <Attachments>
          {files.map((file) => (
            <Attachment
              key={file.url}
              type={file.kind === "image" ? "image" : "file"}
              name={file.name}
              size={file.size}
              src={file.url}
              onRemove={() => {
                URL.revokeObjectURL(file.url)
                onDraftChange({ text, files: files.filter((f) => f !== file) })
                inputRef.current?.focus()
              }}
            />
          ))}
        </Attachments>
      ) : null}
      <PromptInputTextarea
        ref={inputRef}
        placeholder={placeholder}
        onPaste={(event) => {
          if (event.clipboardData.files.length === 0) return
          event.preventDefault()
          attach(event.clipboardData.files)
        }}
      />
      <input
        ref={fileRef}
        type="file"
        multiple
        hidden
        onChange={(event) => {
          attach(event.target.files ?? [])
          event.target.value = ""
        }}
      />
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputAttachButton onClick={() => fileRef.current?.click()} />
        </PromptInputTools>
        <PromptInputSubmit
          status={busy ? "streaming" : "ready"}
          onStop={() => {
            onStop()
            if (hasHover()) inputRef.current?.focus()
          }}
        />
      </PromptInputFooter>
    </PromptInput>
  )
}
