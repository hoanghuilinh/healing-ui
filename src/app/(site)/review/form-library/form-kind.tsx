"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { Button } from "@/registry/healing/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

/** Những gì một thư viện form đưa cho ô: field của Controller (React Hook Form), của form.Field (TanStack Form). */
export type Bound<Value> = {
  name: string
  /** Cả form đang khoá: useForm({ disabled }) của React Hook Form đưa vào từng ô như vậy. */
  disabled: boolean
  value: Value
  onChange: (value: Value) => void
  onBlur: (event: React.FocusEvent<HTMLElement>) => void
  ref: (element: HTMLElement | null) => void
}

export type KindProps = { name: string; disabled: boolean }

const isEmpty = (value: unknown) =>
  !value || (Array.isArray(value) && value.length === 0)

/**
 * Một loại ô trong form của riêng nó, giá trị do thư viện form thu nhỏ này giữ. Còn trống là lỗi; câu lỗi hiện khi đã rời ô hoặc đã
 * bấm gửi, như mode onTouched của React Hook Form.
 * - Send làm như React Hook Form: gọi focus() trên phần tử mà ref của ô đưa cho.
 * - Find làm như hướng dẫn của TanStack Form: tìm [aria-invalid=true] đầu tiên rồi gọi focus().
 * - Unset làm như form.reset() của thư viện khi ô chưa có giá trị đầu: value thành undefined.
 */
export function kind<Value>(
  empty: Value,
  draw: (field: Bound<Value>) => React.ReactNode
) {
  return function FormKind({ name, disabled }: KindProps) {
    const [value, setValue] = React.useState<Value | undefined>(empty)
    // Thư viện form đọc giá trị ngay trong lúc ô báo rời đi, trước khi trang vẽ lại.
    const arrived = React.useRef(empty)
    // Mỗi lần ô báo rời đi: tên thẻ của currentTarget (sự kiện tới nơi dùng còn đủ), kèm "đã điền" khi giá trị đã tới trước đó.
    const [left, setLeft] = React.useState<string[]>([])
    const [sent, setSent] = React.useState(false)
    const form = React.useRef<HTMLFormElement>(null)
    const element = React.useRef<HTMLElement>(null)
    const wrong = isEmpty(value) && (sent || left.length > 0)
    const bound: Bound<Value> = {
      name: "value",
      disabled,
      value: value as Value,
      onChange: (next) => {
        arrived.current = next
        setValue(next)
      },
      onBlur: ({ currentTarget }) => {
        const filled = isEmpty(arrived.current) ? "" : " đã điền"
        setLeft((all) => [...all, currentTarget.tagName + filled])
      },
      ref: React.useCallback((found) => {
        element.current = found
      }, []),
    }
    return (
      <form
        ref={form}
        data-case={name}
        data-filled={!isEmpty(value) || undefined}
        className="flex max-w-144 flex-col items-start gap-xl rounded-lg border border-secondary p-2xl"
        onSubmit={(event) => {
          event.preventDefault()
          flushSync(() => setSent(true))
          if (isEmpty(value)) element.current?.focus()
        }}
      >
        <Input aria-label="Before" size="xs" />
        <Field invalid={wrong} touched={left.length > 0}>
          <FieldLabel>{`Label of ${name}`}</FieldLabel>
          {draw(bound)}
          <FieldDescription>{`Hint of ${name}`}</FieldDescription>
          <FieldError errors={[wrong ? "Required here" : undefined]} />
        </Field>
        <div className="flex gap-md">
          <Button type="submit" size="xs" hierarchy="secondary">
            Send
          </Button>
          <Button
            size="xs"
            hierarchy="secondary"
            onClick={() => {
              flushSync(() => setSent(true))
              form.current
                ?.querySelector<HTMLElement>('[aria-invalid="true"]')
                ?.focus()
            }}
          >
            Find
          </Button>
          <Button
            size="xs"
            hierarchy="secondary"
            onClick={() => {
              setValue(undefined)
              setLeft([])
              setSent(false)
            }}
          >
            Unset
          </Button>
        </div>
        {/* Cao sẵn một dòng: chữ hiện ra đúng lúc đang nhấn nút của form sau mà đẩy nút đi thì cú bấm trượt. */}
        <output data-left className="h-5 text-sm text-tertiary">
          {left.join(" ")}
        </output>
      </form>
    )
  }
}
