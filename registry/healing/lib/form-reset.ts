import * as React from "react"

import { attach } from "@/registry/healing/lib/tab-stops"

// Form nhập lại (nút type="reset", form.reset(), hay React tự làm khi action của
// form chạy xong) thì trình duyệt chỉ đưa ô của chính nó về giá trị đầu.
// Component giữ giá trị bằng React không hay biết: màn hình còn giá trị cũ, có ô
// còn gửi đi khác thứ đang hiện. Các hook ở đây để mọi ô cùng nhập lại với form.

type Field = { node: Element; reset: () => void }

/** Mỗi trang một chỗ nghe. Sự kiện reset không ra khỏi shadow root, nên mỗi shadow root cũng là một trang. */
const pages = new WeakMap<Node, Set<Field>>()

const CONTROL = "input, select, textarea, button"

/** Form của một ô, kể cả ô đứng ngoài form và nối vào bằng thuộc tính form: khi đó chỉ phần gửi giá trị mang thuộc tính. */
function formOf(node: Element) {
  const parts = node.matches(CONTROL) ? [node] : node.querySelectorAll(CONTROL)
  for (const part of parts as Iterable<HTMLInputElement>)
    if (part.form) return part.form
  return node.closest("form")
}

function onReset(event: Event) {
  // Nơi dùng chặn lại (preventDefault) thì trình duyệt không nhập lại gì.
  if (event.defaultPrevented) return
  // Gọi hết các ô trong một lượt: React vẽ lại đúng một lần.
  for (const { node, reset } of pages.get(event.currentTarget as Node) ?? [])
    if (formOf(node) === event.target) reset()
}

function listen(node: Element, reset: () => void) {
  const page = node.getRootNode()
  const fields = pages.get(page) ?? new Set()
  if (!fields.size) {
    pages.set(page, fields)
    page.addEventListener("reset", onReset)
  }
  const field = { node, reset }
  fields.add(field)
  return () => {
    fields.delete(field)
    if (!fields.size) page.removeEventListener("reset", onReset)
  }
}

/**
 * Ref cho phần tử của ô (khung, hoặc ô ẩn mang giá trị): form chứa nó nhập lại thì gọi reset, để ô đưa giá trị tự giữ về defaultValue
 * và bỏ phần đang gõ dở. Như ô của trình duyệt, nhập lại không gọi onValueChange. reset chạy ngay trước khi trình duyệt nhập lại các ô
 * của chính nó.
 *
 * `value`: giá trị nơi dùng giữ. Từ có thành undefined là nơi dùng vừa xoá (thư viện form nhập lại một ô chưa đặt giá trị đầu): cũng
 * gọi reset, không thì ô hiện lại giá trị nó tự giữ từ trước.
 */
export function useFormReset<T extends Element>(
  ref: React.Ref<T> | undefined,
  reset: (node: T) => void,
  value?: unknown
) {
  const latest = React.useRef(reset)
  // Không dùng useLayoutEffect: action xong, React nhập lại form ngay trong lượt
  // vẽ mang kết quả của action, trước mọi layout effect. Ô phải về defaultValue
  // vừa nhận trong chính lượt đó.
  React.useInsertionEffect(() => {
    latest.current = reset
  })
  const field = React.useRef<T>(null)
  const before = React.useRef(value)
  React.useLayoutEffect(() => {
    if (before.current !== undefined && value === undefined && field.current)
      latest.current(field.current)
    before.current = value
  }, [value])
  return React.useCallback(
    (node: T | null) => {
      if (!node) return
      field.current = node
      const leave = listen(node, () => latest.current(node))
      const detach = attach(ref, node)
      return () => {
        field.current = null
        leave()
        detach()
      }
    },
    [ref]
  )
}

/** Hai giá trị như nhau, hoặc hai danh sách có cùng các phần tử. */
const same = (a: unknown, b: unknown) =>
  Object.is(a, b) ||
  (Array.isArray(a) &&
    Array.isArray(b) &&
    a.length === b.length &&
    a.every((item, at) => Object.is(item, b[at])))

/** Ô ẩn của Checkbox, Radio, Switch trong Base UI. */
const HIDDEN =
  "input[aria-hidden=true]:is([type=checkbox], [type=radio])" as const

/**
 * Trình duyệt đưa ô ẩn về thuộc tính checked, mà React chỉ viết thuộc tính đó lúc mới vẽ. Giữ nó theo lựa chọn đang hiện thì form
 * nhập lại lúc nào, ô ẩn cũng không gửi đi thứ khác.
 */
function keepChecked(box: Element) {
  const inputs = box.matches(HIDDEN) ? [box] : box.querySelectorAll(HIDDEN)
  for (const input of inputs as Iterable<HTMLInputElement>)
    if (input.defaultChecked !== input.checked)
      input.defaultChecked = input.checked
}

/**
 * Giá trị của một ô dựng trên Base UI: nơi dùng giữ (value), hoặc ô tự giữ, bắt đầu từ defaultValue và về đó khi form nhập lại. Base
 * UI cũng tự giữ được, nhưng không có cách nào đưa về từ ngoài.
 *
 * - `empty`: giá trị khi chưa có gì (null, [], false).
 * - `ref`: đặt ở khung của nhóm, hoặc ở ô ẩn (inputRef) khi component gốc không vẽ khung.
 */
export function useFormValue<Value, T extends Element>(
  ref: React.Ref<T> | undefined,
  value: Value | undefined,
  defaultValue: Value | null | undefined,
  empty: Value
) {
  const start = defaultValue ?? empty
  const [own, setOwn] = React.useState(start)
  const held = value === undefined
  const [wasHeld, setWasHeld] = React.useState(held)
  if (held !== wasHeld) {
    setWasHeld(held)
    // value từ có thành undefined là nơi dùng vừa xoá: ô trống, không hiện lại
    // giá trị ô tự giữ từ trước.
    if (held) setOwn(() => empty)
  }

  const box = React.useRef<T>(null)
  React.useLayoutEffect(() => {
    if (box.current) keepChecked(box.current)
  })
  // Danh sách như cũ thì giữ nguyên danh sách cũ: với Base UI, một mảng mới là
  // người dùng vừa đổi giá trị, và lỗi máy chủ trả về cho ô này bị xoá.
  const join = useFormReset(ref, () => {
    if (held) setOwn((now) => (same(now, start) ? now : start))
  })
  return {
    value: held ? own : value,
    /** Bọc onValueChange của nơi dùng trước khi đưa cho Base UI. */
    change:
      <Next, Details extends { isCanceled: boolean }>(
        report: ((next: Next, details: Details) => void) | undefined
      ) =>
      (next: Next, details: Details) => {
        report?.(next, details)
        if (held && !details.isCanceled) setOwn(() => next as unknown as Value)
      },
    ref: React.useCallback(
      (node: T | null) => {
        box.current = node
        const leave = join(node)
        return () => {
          box.current = null
          leave?.()
        }
      },
      [join]
    ),
  }
}

/**
 * Ô số của Base UI: đang gõ trong ô thì nó giữ nguyên chữ, không theo giá trị đổi từ ngoài. Form nhập lại đúng lúc đó (bấm Enter để
 * gửi) thì phải dựng lại ô: đặt key và ref trả về vào component gốc. Con trỏ vẫn ở trong ô, cuối chữ, như ô của trình duyệt.
 */
export function useFreshInput<T extends Element>(
  ref: React.Ref<T> | undefined
) {
  const [key, setKey] = React.useState(0)
  const typing = React.useRef(false)
  const join = useFormReset(ref, (node) => {
    if (!node.querySelector("input:focus")) return
    typing.current = true
    setKey((last) => last + 1)
  })
  return {
    key,
    ref: React.useCallback(
      (node: T | null) => {
        const leave = join(node)
        const input = typing.current && node?.querySelector("input")
        if (input) {
          typing.current = false
          input.setSelectionRange(input.value.length, input.value.length)
          input.focus()
        }
        return leave
      },
      [join]
    ),
  }
}
