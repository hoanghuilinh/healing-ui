"use client"

import * as React from "react"
import FaceGrinIcon from "@healing-icons/react/outline/face-grin"
import Paperclip2Icon from "@healing-icons/react/outline/paperclip-2"
import WaveformLinesIcon from "@healing-icons/react/outline/waveform-lines"

import {
  pickFiles,
  type Draft,
  type PickedFile,
} from "@/registry/healing/blocks/chat-01/components/picked-files"
import { STICKER_LIST } from "@/registry/healing/blocks/chat-01/components/stickers"
import type { StickerName } from "@/registry/healing/blocks/chat-01/components/conversations"
import { cn } from "@/registry/healing/lib/utils"
import { Attachment, Attachments } from "@/registry/healing/ui/attachment"
import {
  BubbleReactionPicker,
  BubbleReactionPickerItem,
} from "@/registry/healing/ui/bubble"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/registry/healing/ui/input-group"
import { Link } from "@/registry/healing/ui/link"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

// Ô soạn tin của hộp thư (Figma Message action 9206:602532, type textarea-input): chữ nhiều dòng, đính kèm, nhãn dán, Send.
// Enter gửi, Shift Enter xuống dòng. Số ký tự chỉ hiện khi gần hết chỗ.

const NEAR_LIMIT = 50

type MessageComposerProps = {
  ref?: React.Ref<HTMLTextAreaElement>
  /** Người nhận, có trong chữ gợi ý và tên của ô. */
  to: string
  draft: Draft
  onDraftChange: (draft: Draft) => void
  onSend: () => void
  onSticker: (sticker: StickerName) => void
  /** Có hàm này thì hiện nút ghi âm ở góc trên phải. */
  onVoice?: () => void
  /** Số ký tự tối đa của một tin. */
  limit?: number
}

export function MessageComposer({
  ref,
  to,
  draft,
  onDraftChange,
  onSend,
  onSticker,
  onVoice,
  limit = 500,
}: MessageComposerProps) {
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const [stickersOpen, setStickersOpen] = React.useState(false)
  const hintId = React.useId()
  React.useImperativeHandle(ref, () => inputRef.current!, [])

  const { text, files } = draft
  const left = limit - text.length
  const ready = left >= 0 && (text.trim() !== "" || files.length > 0)

  function attach(list: Iterable<File>) {
    const picked = pickFiles(list)
    if (picked.length === 0) return
    onDraftChange({ text, files: [...files, ...picked] })
    inputRef.current?.focus()
  }

  function detach(file: PickedFile) {
    URL.revokeObjectURL(file.url)
    onDraftChange({ text, files: files.filter((f) => f !== file) })
    inputRef.current?.focus()
  }

  function send() {
    if (!ready) return
    onSend()
    inputRef.current?.focus()
  }

  return (
    <InputGroup>
      {files.length > 0 ? (
        <InputGroupAddon align="block-start" className="pt-xl pb-xs">
          <Attachments>
            {files.map((file) => (
              <Attachment
                key={file.url}
                type={file.kind === "image" ? "image" : "file"}
                name={file.name}
                size={file.size}
                src={file.url}
                onRemove={() => detach(file)}
              />
            ))}
          </Attachments>
        </InputGroupAddon>
      ) : null}
      <InputGroupTextarea
        ref={inputRef}
        rows={1}
        aria-label={`Message ${to}`}
        aria-describedby={hintId}
        aria-invalid={left < 0 || undefined}
        placeholder={`Reply to ${to}…`}
        value={text}
        onValueChange={(value) => onDraftChange({ text: value, files })}
        onKeyDown={(event) => {
          // Đang ghép dấu (Telex, tiếng Nhật) thì Enter là chốt chữ, chưa phải gửi.
          if (event.key !== "Enter" || event.shiftKey) return
          if (event.nativeEvent.isComposing || event.keyCode === 229) return
          event.preventDefault()
          send()
        }}
        onPaste={(event) => {
          if (event.clipboardData.files.length === 0) return
          event.preventDefault()
          attach(event.clipboardData.files)
        }}
        className={cn("max-h-40 min-h-12 pb-xs", onVoice && "pe-12")}
      />
      {onVoice ? (
        <ButtonUtility
          hierarchy="tertiary"
          icon={<WaveformLinesIcon />}
          accessibleLabel="Record a voice message"
          onClick={onVoice}
          className="absolute end-md top-md"
        />
      ) : null}
      <span id={hintId} className="sr-only">
        Press Enter to send, Shift Enter for a new line.
      </span>
      <InputGroupAddon align="block-end" className="justify-end gap-xxs">
        <span role="status" className="sr-only">
          {left < 0
            ? `Over the ${limit} character limit`
            : left <= NEAR_LIMIT
              ? `Less than ${NEAR_LIMIT + 1} characters left`
              : ""}
        </span>
        {left <= NEAR_LIMIT ? (
          <span
            aria-hidden
            className={cn(
              "me-auto text-xs tabular-nums",
              left < 0 && "text-error-primary"
            )}
          >
            {text.length}/{limit}
          </span>
        ) : null}
        <input
          ref={fileRef}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            attach(event.target.files ?? [])
            // Xoá giá trị để chọn lại đúng tệp vừa gỡ vẫn nhận.
            event.target.value = ""
          }}
        />
        <ButtonUtility
          hierarchy="tertiary"
          icon={<Paperclip2Icon />}
          accessibleLabel="Attach files"
          onClick={() => fileRef.current?.click()}
        />
        <Popover open={stickersOpen} onOpenChange={setStickersOpen}>
          <PopoverTrigger
            render={
              <ButtonUtility
                hierarchy="tertiary"
                icon={<FaceGrinIcon />}
                accessibleLabel="Send a sticker"
              />
            }
          />
          <PopoverContent
            aria-label="Stickers"
            side="top"
            align="end"
            className="w-auto rounded-full border-0 bg-transparent p-0"
          >
            <BubbleReactionPicker aria-label="Stickers">
              {STICKER_LIST.map(({ name, label, icon }) => (
                <BubbleReactionPickerItem
                  key={name}
                  accessibleLabel={label}
                  onClick={() => {
                    onSticker(name)
                    setStickersOpen(false)
                  }}
                  className="text-fg-brand-primary"
                >
                  {icon}
                </BubbleReactionPickerItem>
              ))}
            </BubbleReactionPicker>
          </PopoverContent>
        </Popover>
        <Link
          disabled={!ready}
          onClick={send}
          // Vùng bấm nới ra 8 px mỗi phía, hình giữ như Figma.
          className="relative ms-sm after:absolute after:-inset-md"
        >
          Send
        </Link>
      </InputGroupAddon>
    </InputGroup>
  )
}
