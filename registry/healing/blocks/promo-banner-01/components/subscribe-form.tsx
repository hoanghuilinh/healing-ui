"use client"

import * as React from "react"

import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

// Ô đăng ký nhận tin trong Promo banner (Figma type text-field): ô nhập và nút rộng 360 (khối dưới 896 còn 280),
// khối hẹp hơn 672 thì xếp dọc rộng đầy.
// Nhãn ô email ẩn bằng sr-only vì Figma không vẽ nhãn. Nối API thật ở dự án dùng block.

const focus = (node: HTMLElement | null) => node?.focus()

export function SubscribeForm() {
  const id = React.useId()
  const [done, setDone] = React.useState(false)

  // Biểu mẫu biến mất cùng nút vừa bấm: focus chuyển vào lời xác nhận để trình đọc đọc ngay.
  if (done)
    return (
      <p ref={focus} tabIndex={-1} className="font-medium outline-none">
        Thanks for subscribing. Check your inbox to confirm.
      </p>
    )

  return (
    <form
      className="flex flex-col gap-xl pt-xs @2xl:w-70 @2xl:flex-row @2xl:pt-0 @4xl:w-90"
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
    >
      <Field className="flex-1">
        <FieldLabel htmlFor={id} className="sr-only">
          Email
        </FieldLabel>
        <Input
          id={id}
          name="email"
          type="email"
          size="sm"
          placeholder="Enter your email"
          autoComplete="email"
          required
        />
      </Field>
      <Button type="submit" size="sm" hierarchy="secondary">
        Subscribe
      </Button>
    </form>
  )
}
