"use client"

import { CheckIcon, CopyIcon } from "@healing-icons/react"
import { useEffect, useRef, useState } from "react"

import { IconButton } from "@/registry/healing/ui/icon-button"

// Nút chép nội dung khối code. Bấm xong: icon thành dấu tích 2 giây và
// vùng aria-live báo "Đã chép" cho trình đọc màn hình.
export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <IconButton
        size="xs"
        hierarchy="tertiary"
        className={className}
        icon={copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        accessibleLabel={copied ? "Đã chép" : "Chép code"}
        onClick={copy}
        data-copied={copied || undefined}
      />
      <span role="status" className="sr-only">
        {copied ? "Đã chép vào bộ nhớ tạm" : ""}
      </span>
    </>
  )
}
