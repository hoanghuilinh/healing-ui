"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/registry/healing/lib/utils"

// Mẫu chữ kèm cỡ thật (px) đọc từ trình duyệt: cỡ display đổi theo mốc breakpoint (5. Breakpoint).
export function TypeSample({
  className,
  label,
  text,
}: {
  className: string
  label: string
  text: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [size, setSize] = useState("")
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => {
      const s = getComputedStyle(el)
      setSize(`${parseFloat(s.fontSize)}px / ${parseFloat(s.lineHeight)}px`)
    }
    read()
    window.addEventListener("resize", read)
    return () => window.removeEventListener("resize", read)
  }, [])
  return (
    <li className="flex flex-col gap-xs border-b border-secondary pb-xl desktop:flex-row desktop:items-baseline desktop:gap-3xl">
      <div className="flex w-48 shrink-0 flex-col">
        <code className="font-mono text-xs text-primary">{label}</code>
        <span className="text-xs text-tertiary">{size || " "}</span>
      </div>
      <p
        ref={ref}
        className={cn("min-w-0 text-balance text-primary", className)}
      >
        {text}
      </p>
    </li>
  )
}
