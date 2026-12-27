"use client"

import * as React from "react"

// Tách khỏi Checkbox, Radio group: Table chỉ đặt cỡ mặc định cho ô chọn bên trong, không phải mang theo cả hai component.

/** Cỡ mặc định cho các Checkbox bên trong (CheckboxGroup, Table đặt). Prop size của từng ô vẫn ưu tiên hơn. */
const CheckboxSizeContext = React.createContext<"sm" | "md" | "lg" | undefined>(
  undefined
)

/** Cỡ mặc định cho các RadioGroupItem bên trong (RadioGroup, Table đặt). Prop size của từng mục vẫn ưu tiên hơn. */
const RadioSizeContext = React.createContext<"sm" | "md" | "lg" | undefined>(
  undefined
)

export { CheckboxSizeContext, RadioSizeContext }
