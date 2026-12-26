"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { useRender } from "@base-ui/react/use-render"

import { isLinkElement } from "@/registry/healing/lib/element"
import { useKeepFocus } from "@/registry/healing/lib/tab-stops"

// Thẻ gốc dùng chung của Button, Icon button, Social button, FAB, Close button, Toggle, Chip: bình thường là Button của Base UI.
// Khi render là thẻ có href (a, Link của Next) thì thành link thật: vai trò link, Enter mở, bấm giữa mở tab mới,
// không có type hay disabled của thẻ button. Button của Base UI chỉ nhận thẻ button, đưa thẻ a vào là báo lỗi console.
// Bấm bằng bàn phím mà nút bị khoá hay biến mất thì focus không rơi (useKeepFocus).

type ButtonRootProps = Omit<ButtonPrimitive.Props, "className" | "style"> & {
  className?: string
  style?: React.CSSProperties
}

function ButtonRoot(props: ButtonRootProps) {
  return isLinkElement(props.render) ? (
    <LinkRoot {...props} />
  ) : (
    <PressRoot {...props} />
  )
}

function PressRoot({ ref, focusableWhenDisabled, ...props }: ButtonRootProps) {
  const [own, here] = useKeepFocus(ref)
  return (
    <ButtonPrimitive
      ref={own}
      // undefined chứ không phải false: trong Toolbar, nút khoá vẫn tới được bằng phím mũi tên.
      focusableWhenDisabled={focusableWhenDisabled ?? (here || undefined)}
      {...props}
    />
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
  const [own, here] = useKeepFocus(ref)
  const off = props.disabled && {
    role: "link",
    "aria-disabled": true,
    "data-disabled": "",
    // Nơi dùng bỏ href lúc khoá thì thẻ a không nhận focus nữa: đang đứng ở đó thì giữ lại.
    ...(here && { tabIndex: 0 }),
    onClick: (event: React.MouseEvent) => event.preventDefault(),
  }
  return useRender({
    render: render as React.ReactElement,
    ref: own,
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
