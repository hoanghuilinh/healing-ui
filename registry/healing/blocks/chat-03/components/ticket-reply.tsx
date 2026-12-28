"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import BoltIcon from "@healing-icons/react/outline/bolt"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import Paperclip2Icon from "@healing-icons/react/outline/paperclip-2"

import {
  pickFiles,
  type PickedFile,
} from "@/registry/healing/blocks/chat-01/components/picked-files"
import { PersonAvatar } from "@/registry/healing/blocks/chat-01/components/person-avatar"
import {
  SENDERS,
  SHORTCUTS,
} from "@/registry/healing/blocks/chat-03/components/ticket"
import { focusIsFree } from "@/registry/healing/lib/tab-stops"
import { OWN_NAME, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { cn } from "@/registry/healing/lib/utils"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import { Button } from "@/registry/healing/ui/button"
import { CloseButton } from "@/registry/healing/ui/close-button"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/registry/healing/ui/menu"
import { Textarea } from "@/registry/healing/ui/textarea"

// Ô trả lời của nhân viên hỗ trợ (Figma Message action 9206:602532, type advanced): chọn tên người gửi, câu trả lời mẫu, đính kèm.
// Enter xuống dòng, ⌘ Enter hoặc Ctrl Enter gửi. Khung hẹp thì Shortcuts, Attach chỉ còn icon, hẹp nữa thì người gửi chỉ còn avatar.

/** Khung hẹp: ẩn cả phần chữ của nút (vẫn là tên đọc), icon nằm giữa nút. */
const ICON_ONLY = "@max-lg:[&>span:last-child]:sr-only"

export type Reply = {
  from: string
  text: string
  files: readonly PickedFile[]
}

type TicketReplyProps = {
  ref?: React.Ref<HTMLTextAreaElement>
  /** Tên khách, có trong chữ gợi ý và tên của ô. */
  to: string
  /** Tin đang được trích trong câu trả lời. */
  quote?: { from: string; text: string }
  onCancelQuote: () => void
  onSend: (reply: Reply) => void
}

export function TicketReply({
  ref,
  to,
  quote,
  onCancelQuote,
  onSend,
}: TicketReplyProps) {
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const hintId = React.useId()
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState<readonly PickedFile[]>([])
  const [sender, setSender] = React.useState(SENDERS[0]!)
  React.useImperativeHandle(ref, () => inputRef.current!, [])

  const ready = text.trim() !== "" || files.length > 0
  const focus = () => inputRef.current?.focus()

  function send() {
    if (!ready) return
    onSend({ from: sender, text: text.trim(), files })
    setText("")
    setFiles([])
    focus()
  }

  /** Chèn câu mẫu vào chỗ con trỏ, con trỏ đứng sau câu vừa chèn. */
  function insert(snippet: string) {
    const input = inputRef.current!
    const { selectionStart, selectionEnd } = input
    const before = text.slice(0, selectionStart)
    const start = before && !/\s$/.test(before) ? `${before} ` : before
    flushSync(() => setText(start + snippet + text.slice(selectionEnd)))
    const caret = start.length + snippet.length
    input.setSelectionRange(caret, caret)
  }

  return (
    <div className="@container flex flex-col gap-md">
      {quote ? (
        <div className="flex items-center gap-md rounded-md bg-secondary py-xs ps-xl pe-xs shadow-[inset_3px_0_0_var(--color-border-brand)] rtl:shadow-[inset_-3px_0_0_var(--color-border-brand)] forced-colors:border-s-3 forced-colors:border-[Highlight]">
          <p className="flex min-w-0 flex-1 gap-xs text-sm text-tertiary">
            <span className="shrink-0 font-medium text-secondary">
              Replying to {quote.from}
            </span>{" "}
            <span
              dir="auto"
              className={cn(OWN_NAME, "min-w-0 flex-1")}
              onPointerEnter={titleWhenCut}
            >
              {quote.text}
            </span>
          </p>
          <CloseButton
            size="3xs"
            accessibleLabel="Remove quote"
            onClick={() => {
              onCancelQuote()
              focus()
            }}
          />
        </div>
      ) : null}
      <Textarea
        ref={inputRef}
        size="md"
        aria-label={`Reply to ${to}`}
        aria-describedby={hintId}
        placeholder={`Reply to ${to}…`}
        value={text}
        onValueChange={setText}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return
          event.preventDefault()
          send()
        }}
      />
      <span id={hintId} className="sr-only">
        Press Command Enter or Control Enter to send.
      </span>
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
                setFiles((all) => all.filter((f) => f !== file))
                focus()
              }}
            />
          ))}
        </Attachments>
      ) : null}
      <div className="flex items-center gap-xs @max-lg:gap-xxs">
        <Menu>
          <MenuTrigger
            render={
              <Button
                size="sm"
                hierarchy="tertiary"
                iconLeading={
                  <PersonAvatar
                    name={sender}
                    group={sender !== SENDERS[0]}
                    size="xs"
                  />
                }
                iconTrailing={<ChevronDownIcon />}
                className="me-auto min-w-0 shrink"
              />
            }
          >
            <span className="sr-only">Reply as </span>
            <span className="@max-xs:sr-only">{sender}</span>
          </MenuTrigger>
          <MenuContent align="start">
            <MenuRadioGroup value={sender} onValueChange={setSender}>
              <MenuLabel>Reply as</MenuLabel>
              {SENDERS.map((name) => (
                <MenuRadioItem key={name} value={name} closeOnClick>
                  {name}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        <Menu>
          <MenuTrigger
            render={
              <Button
                size="sm"
                hierarchy="tertiary"
                iconLeading={<BoltIcon />}
                className={ICON_ONLY}
              />
            }
          >
            Shortcuts
          </MenuTrigger>
          <MenuContent
            align="end"
            className="w-80"
            finalFocus={() => focusIsFree() && inputRef.current}
          >
            <MenuGroup>
              <MenuLabel>Insert a saved reply</MenuLabel>
              {SHORTCUTS.map(({ title, text: snippet }) => (
                <MenuItem
                  key={title}
                  description={snippet}
                  onClick={() => insert(snippet)}
                >
                  {title}
                </MenuItem>
              ))}
            </MenuGroup>
          </MenuContent>
        </Menu>
        <input
          ref={fileRef}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            const picked = pickFiles(event.target.files ?? [])
            setFiles((all) => [...all, ...picked])
            event.target.value = ""
            focus()
          }}
        />
        <Button
          size="sm"
          hierarchy="tertiary"
          iconLeading={<Paperclip2Icon />}
          onClick={() => fileRef.current?.click()}
          className={ICON_ONLY}
        >
          Attach
        </Button>
        <Button
          size="sm"
          disabled={!ready}
          onClick={send}
          className="@lg:ms-xs"
        >
          Send
        </Button>
      </div>
    </div>
  )
}
