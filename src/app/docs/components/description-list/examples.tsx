"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "@healing-icons/react"

import { DescriptionList, DescriptionListItem } from "@/registry/healing/ui/description-list"
import { IconButton } from "@/registry/healing/ui/icon-button"

// Nút chép giá trị: tên nêu đối tượng ("Chép mã đơn"), chép xong báo "Đã chép" qua aria-live (A11y Figma).
function CopyAction({ value, name }: { value: string; name: string }) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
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
        icon={copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        accessibleLabel={`Chép ${name}`}
        onClick={copy}
      />
      <span role="status" className="sr-only">
        {copied ? `Đã chép ${name}` : ""}
      </span>
    </>
  )
}

export function ActionExample() {
  return (
    <DescriptionList className="max-w-120">
      <DescriptionListItem label="Mã đơn" action={<CopyAction value="HL-20261217-0042" name="mã đơn" />}>
        HL-20261217-0042
      </DescriptionListItem>
      <DescriptionListItem label="Mã vận đơn" action={<CopyAction value="GHN8812345" name="mã vận đơn" />}>
        GHN8812345
      </DescriptionListItem>
      <DescriptionListItem label="Ghi chú" />
    </DescriptionList>
  )
}
