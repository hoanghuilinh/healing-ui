"use client"

import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"
import { useEffect, useRef, useState } from "react"

import { IconButton } from "@/registry/healing/ui/icon-button"

/** Ghi vào bộ nhớ tạm, xong thì copied là true trong 2 giây. Trả về false khi trình duyệt không cho ghi. */
export function useCopy() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  /** Chữ phải tải về thì đưa lời hứa: Safari chỉ cho ghi ngay trong lúc bấm, tải xong mới ghi là bị chặn. */
  async function copy(text: string | Promise<Blob>) {
    try {
      if (typeof text === "string") await navigator.clipboard.writeText(text)
      else
        await navigator.clipboard.write([
          new ClipboardItem({ "text/plain": text }),
        ])
    } catch {
      return false
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
    return true
  }

  return { copied, copy }
}

/** Báo "đã chép" cho trình đọc màn hình. */
export function CopyStatus({ copied }: { copied: boolean }) {
  return (
    <span role="status" className="sr-only">
      {copied ? "Đã chép vào bộ nhớ tạm" : ""}
    </span>
  )
}

// Nút chép nội dung khối code. Bấm xong: icon thành dấu tích 2 giây và
// vùng aria-live báo "Đã chép" cho trình đọc màn hình.
export function CopyButton({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  const { copied, copy } = useCopy()

  return (
    <>
      <IconButton
        size="xs"
        hierarchy="tertiary"
        className={className}
        icon={copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        accessibleLabel={copied ? "Đã chép" : "Chép code"}
        onClick={() => copy(text)}
        data-copied={copied || undefined}
      />
      <CopyStatus copied={copied} />
    </>
  )
}
