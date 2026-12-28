"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { EditableHeading } from "@/registry/healing/ui/editable-heading"
import {
  InputGroup,
  InputGroupTextarea,
} from "@/registry/healing/ui/input-group"
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/healing/ui/prompt-input"
import { Textarea } from "@/registry/healing/ui/textarea"

const LINES = (n: number) =>
  Array.from({ length: n }, (_, i) => `Line ${i + 1}`).join("\n")

// Ô nhiều dòng cao theo chữ. tests/field-sizing.spec.ts so chiều cao ở trình duyệt có field-sizing với trình duyệt chưa có.
export default function FieldSizingReview() {
  const [wide, setWide] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState(LINES(6))
  const [question, setQuestion] = React.useState("")
  const heading = React.useRef<HTMLTextAreaElement>(null)
  const note = React.useRef<HTMLTextAreaElement>(null)
  const reply = React.useRef<HTMLTextAreaElement>(null)
  const prompt = React.useRef<HTMLTextAreaElement>(null)
  return (
    <div className="grid justify-items-start gap-2xl p-xl">
      <div className="flex flex-wrap gap-md">
        <Button size="sm" onClick={() => setWide(!wide)}>
          Change width
        </Button>
        <Button size="sm" onClick={() => setOpen(!open)}>
          Show hidden note
        </Button>
        <Button size="sm" onClick={() => setDraft("")}>
          Clear reply
        </Button>
        {(
          [
            ["Heading", heading],
            ["Note", note],
            ["Reply", reply],
            ["Question", prompt],
          ] as const
        ).map(([name, ref]) => (
          <Button
            key={name}
            size="sm"
            hierarchy="secondary"
            onClick={() => ref.current?.focus()}
          >
            Focus {name.toLowerCase()}
          </Button>
        ))}
      </div>
      <div data-frame className={wide ? "w-90" : "w-60"}>
        <div className="grid gap-2xl">
          <EditableHeading
            ref={heading}
            aria-label="Heading"
            defaultValue="A long title that needs several lines in a narrow box"
          />
          <Textarea ref={note} aria-label="Note" defaultValue={LINES(12)} />
          <Textarea
            aria-label="Empty note"
            placeholder={`Write something. ${"A long hint takes more lines. ".repeat(6)}`}
          />
          <Textarea
            aria-label="Fixed note"
            defaultValue={LINES(20)}
            style={{ height: 200 }}
          />
          <Textarea
            aria-label="Tall note"
            defaultValue={LINES(20)}
            className="h-40"
          />
          <Textarea
            aria-label="Bordered note"
            rows={2}
            defaultValue={LINES(9)}
            style={{ borderWidth: 4 }}
          />
          <Textarea aria-label="Eight rows" rows={8} />
          <Textarea aria-label="One row" rows={1} />
          <InputGroup>
            <InputGroupTextarea aria-label="Nine rows" rows={9} />
          </InputGroup>
          <PromptInput>
            <PromptInputTextarea aria-label="Four rows" rows={4} />
          </PromptInput>
          <PromptInput layout="inline">
            <PromptInputTextarea aria-label="Three rows" rows={3} />
          </PromptInput>
          <InputGroup>
            <InputGroupTextarea
              ref={reply}
              aria-label="Reply"
              value={draft}
              onValueChange={setDraft}
              className="min-h-12"
            />
          </InputGroup>
          <PromptInput
            value={question}
            onValueChange={setQuestion}
            onSubmit={() => setQuestion("")}
          >
            <PromptInputTextarea ref={prompt} aria-label="Question" />
            <PromptInputFooter>
              <PromptInputSubmit />
            </PromptInputFooter>
          </PromptInput>
          <PromptInput layout="inline" defaultValue={LINES(40)}>
            <PromptInputTextarea aria-label="Inline question" />
            <PromptInputSubmit />
          </PromptInput>
          <PromptInput layout="inline">
            <PromptInputTextarea
              aria-label="Long hint"
              placeholder="A hint that takes two lines"
            />
            <PromptInputSubmit />
          </PromptInput>
          <EditableHeading
            aria-label="Empty heading"
            size="h3"
            placeholder="A hint that takes two lines"
          />
          <form className="grid gap-md">
            <Textarea aria-label="Form note" name="note" />
            <Button size="sm" type="reset">
              Reset form
            </Button>
          </form>
          <div hidden={!open}>
            <Textarea aria-label="Hidden note" defaultValue={LINES(9)} />
          </div>
          <Textarea aria-label="Last note" defaultValue={LINES(40)} size="md" />
        </div>
      </div>
    </div>
  )
}
