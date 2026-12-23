"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { useRender } from "@base-ui/react/use-render"

// Thẻ gốc dùng chung của Button, Icon button, Social button, FAB: bình thường là Button của Base UI.
// Khi render là thẻ có href (a, Link của Next) thì thành link thật: vai trò link, Enter mở, bấm giữa mở tab mới,
// không có type hay disabled của thẻ button. Button của Base UI chỉ nhận thẻ button, đưa thẻ a vào là báo lỗi console.

type ButtonRootProps = Omit<ButtonPrimitive.Props, "className" | "style"> & {
  className?: string
  style?: React.CSSProperties
}

function isLink(render: ButtonRootProps["render"]) {
  return (
    React.isValidElement<{ href?: unknown }>(render) &&
    (render.type === "a" || render.props.href !== undefined)
  )
}

function ButtonRoot(props: ButtonRootProps) {
  return isLink(props.render) ? (
    <LinkRoot {...props} />
  ) : (
    <ButtonPrimitive {...props} />
  )
}

// Prop chỉ có nghĩa với thẻ button: không gắn lên link.
const BUTTON_ONLY = new Set([
  "type",
  "value",
  "disabled",
  "nativeButton",
  "focusableWhenDisabled",
])

/** Link không có disabled: tắt thì bỏ thao tác bấm, vẫn tới được bằng Tab để người dùng biết có nó. */
function LinkRoot({ render, ref, ...props }: ButtonRootProps) {
  const off = props.disabled && {
    "aria-disabled": true,
    "data-disabled": "",
    onClick: (event: React.MouseEvent) => event.preventDefault(),
  }
  return useRender({
    render: render as React.ReactElement,
    ref: ref as React.Ref<HTMLElement>,
    props: {
      ...Object.fromEntries(
        Object.entries(props).filter(([name]) => !BUTTON_ONLY.has(name))
      ),
      ...off,
    },
  })
}

export { ButtonRoot }
export type { ButtonRootProps }
