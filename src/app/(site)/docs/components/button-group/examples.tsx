"use client"

import * as React from "react"
import MinusIcon from "@healing-icons/react/outline/minus"
import PlusIcon from "@healing-icons/react/outline/plus"
import TextBoldIcon from "@healing-icons/react/outline/text-bold"

import { ButtonGroup, ButtonGroupItem, ButtonGroupText } from "@/registry/healing/ui/button-group"

const MIN = 1
const MAX = 10

/** Bước tăng giảm: nút trừ tắt ở giá trị nhỏ nhất, số đọc lại khi đổi. */
export function StepperExample() {
  const [value, setValue] = React.useState(MIN)
  return (
    <ButtonGroup aria-label="Số lượng">
      <ButtonGroupItem iconOnly aria-label="Giảm" disabled={value <= MIN} onClick={() => setValue((v) => v - 1)}>
        <MinusIcon />
      </ButtonGroupItem>
      <ButtonGroupText aria-live="polite">{value}</ButtonGroupText>
      <ButtonGroupItem iconOnly aria-label="Tăng" disabled={value >= MAX} onClick={() => setValue((v) => v + 1)}>
        <PlusIcon />
      </ButtonGroupItem>
    </ButtonGroup>
  )
}

/** Nút bật tắt công cụ: aria-pressed (Figma current=true). */
export function PressedExample() {
  const [bold, setBold] = React.useState(true)
  return (
    <ButtonGroup aria-label="Định dạng nhanh">
      <ButtonGroupItem pressed={bold} onClick={() => setBold((b) => !b)}>
        <TextBoldIcon />
        In đậm
      </ButtonGroupItem>
      <ButtonGroupItem>Xoá định dạng</ButtonGroupItem>
    </ButtonGroup>
  )
}
