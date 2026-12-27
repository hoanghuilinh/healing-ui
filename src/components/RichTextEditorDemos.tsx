"use client"

import * as React from "react"
import SparkleIcon from "@healing-icons/react/outline/sparkle"

import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import {
  RICH_TEXT_CONTENT,
  RichTextEditor,
  useRichTextEditor,
  type RichTextEditorProps,
} from "@/registry/healing/ui/rich-text-editor"
import { ToolbarButton, ToolbarSeparator } from "@/registry/healing/ui/toolbar"

const SAMPLE =
  '<h2>Release notes</h2><p>We shipped <strong>faster search</strong> and a new <a href="https://example.com">help center</a>.</p><ul><li><p>Search results load in half the time</p></li><li><p>Saved filters stay between visits</p></li></ul>'

/** Trong Field: nhãn, gợi ý; xem HTML nhận được. */
export function RichTextEditorDemo(
  props: Partial<RichTextEditorProps> & { label?: string }
) {
  const { label = "Description", ...rest } = props
  return (
    <Field
      className="w-full max-w-[512px]"
      size={rest.size === "md" ? "md" : "sm"}
    >
      <FieldLabel>{label}</FieldLabel>
      <RichTextEditor placeholder="Write something…" {...rest} />
      <FieldDescription>Supports headings, lists and links.</FieldDescription>
    </Field>
  )
}

/** Nút riêng ở cuối thanh: dùng editor của Tiptap qua useRichTextEditor. */
function GenerateButton() {
  const { editor, disabled } = useRichTextEditor()
  return (
    <ToolbarButton
      icon={<SparkleIcon />}
      accessibleLabel="Generate text"
      disabled={disabled}
      onClick={() =>
        editor
          ?.chain()
          .focus("end")
          .insertContent("<p>Thanks to everyone who sent feedback.</p>")
          .run()
      }
    />
  )
}

/** Thanh advanced, chèn ảnh và nút riêng. */
export function RichTextEditorAdvancedDemo() {
  return (
    <Field className="w-full max-w-[720px]">
      <FieldLabel>Release notes</FieldLabel>
      <RichTextEditor
        size="md"
        defaultValue={SAMPLE}
        onImageUpload={async (file) => URL.createObjectURL(file)}
        toolbarEnd={
          <>
            <ToolbarSeparator />
            <GenerateButton />
          </>
        }
      />
      <FieldDescription>Images are inserted at the cursor.</FieldDescription>
    </Field>
  )
}

/** Kiểm lỗi lúc gửi, giá trị HTML nằm trong FormData; hiển thị lại bằng RICH_TEXT_CONTENT. */
export function RichTextEditorFormDemo() {
  const [invalid, setInvalid] = React.useState(false)
  const [html, setHtml] = React.useState("")
  return (
    <form
      noValidate
      className="flex w-full max-w-[512px] flex-col gap-2xl"
      onSubmit={(event) => {
        event.preventDefault()
        const value = String(
          new FormData(event.currentTarget).get("message") ?? ""
        )
        setInvalid(!value)
        setHtml(value)
      }}
    >
      <Field invalid={invalid} size="sm">
        <FieldLabel required>Message</FieldLabel>
        <RichTextEditor
          name="message"
          contentClassName="h-40"
          onValueChange={() => setInvalid(false)}
        />
        <FieldError match={invalid}>Enter a message.</FieldError>
      </Field>
      <Button type="submit" className="w-fit">
        Send message
      </Button>
      {html ? (
        <output className="rounded-md bg-secondary p-xl">
          {/* Nội dung do chính người xem gõ, đã qua lược đồ của Tiptap. */}
          <div
            className={RICH_TEXT_CONTENT}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </output>
      ) : null}
    </form>
  )
}

export function RichTextEditorStatesDemo() {
  return (
    <div className="flex w-full flex-col gap-4xl">
      <RichTextEditorDemo
        label="Read only"
        readOnly
        defaultValue={SAMPLE}
        contentClassName="h-44"
      />
      <RichTextEditorDemo
        label="Disabled"
        disabled
        defaultValue={SAMPLE}
        contentClassName="h-44"
      />
    </div>
  )
}

export function RichTextEditorFloatingDemo() {
  return (
    <RichTextEditorDemo
      label="Notes"
      toolbar="floating"
      defaultValue={SAMPLE}
      contentClassName="h-60"
    />
  )
}
