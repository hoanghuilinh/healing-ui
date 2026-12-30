"use client"

import * as React from "react"

import { titleWhenCut } from "@/registry/healing/lib/inline-text"

type OneLineProps<T extends React.ElementType> = {
  /** Thẻ hoặc component khác thay cho span: "a", ButtonRoot. */
  as?: T
} & React.ComponentProps<T>

/**
 * Chữ một dòng (kèm class truncate) ở component chạy được trên máy chủ, nơi
 * không gắn được sự kiện: bị cắt thì rê chuột vào đọc được đủ. Component đã có
 * "use client" thì gắn thẳng onPointerEnter={titleWhenCut}.
 */
export function OneLine<T extends React.ElementType = "span">(
  props: OneLineProps<T>
) {
  const { as: Tag = "span", ...rest }: { as?: React.ElementType } = props
  return React.createElement(Tag, { onPointerEnter: titleWhenCut, ...rest })
}
