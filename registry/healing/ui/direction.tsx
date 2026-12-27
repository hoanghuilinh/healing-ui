"use client"

import * as React from "react"
import {
  DirectionProvider as DirectionPrimitive,
  useDirection,
  type TextDirection,
} from "@base-ui/react/direction-provider"

import { DirectionIsSet } from "@/registry/healing/lib/rtl"

// Không có hình Figma, chỉ có hành vi. Như shadcn Direction (bản Base UI): báo hướng chữ cho mọi component
// Base UI bên trong (phím mũi tên của Slider, Tabs, Menu, Radio group đảo chiều, Popover lật bên). Hướng hiển thị
// vẫn do thuộc tính dir của HTML quyết định: đặt dir trên <html> hoặc thẻ bọc, cùng giá trị với provider.

type DirectionProviderProps = {
  /** ltr (mặc định) · rtl. */
  direction?: TextDirection
  /** Tên khác của direction (như thuộc tính dir của HTML, cách viết shadcn). */
  dir?: TextDirection
  children?: React.ReactNode
}

/** Báo hướng chữ cho component Base UI bên trong. Nhớ đặt cùng dir trên HTML. */
function DirectionProvider({ direction, dir, children }: DirectionProviderProps) {
  const set = direction ?? dir
  return (
    <DirectionIsSet.Provider value={set !== undefined}>
      <DirectionPrimitive direction={set ?? "ltr"}>{children}</DirectionPrimitive>
    </DirectionIsSet.Provider>
  )
}

export { DirectionProvider, useDirection }
export type { DirectionProviderProps, TextDirection }
