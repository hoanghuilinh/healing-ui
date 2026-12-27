"use client"

import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"

import { DescriptionList, DescriptionListItem } from "@/registry/healing/ui/description-list"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"

// Nút chép giá trị: tên nêu đối tượng ("Copy order ID"), chép xong báo "Copied" qua aria-live (A11y Figma).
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
      <ButtonUtility
        size="4xs"
        hierarchy="tertiary"
        icon={copied ? <CheckIcon /> : <CopyIcon />}
        accessibleLabel={`Copy ${name}`}
        onClick={copy}
      />
      <span role="status" className="sr-only">
        {copied ? `Copied ${name}` : ""}
      </span>
    </>
  )
}

export function ActionExample() {
  return (
    <DescriptionList className="max-w-120">
      <DescriptionListItem label="Order ID" action={<CopyAction value="HL-20261217-0042" name="order ID" />}>
        HL-20261217-0042
      </DescriptionListItem>
      <DescriptionListItem label="Tracking number" action={<CopyAction value="GHN8812345" name="tracking number" />}>
        GHN8812345
      </DescriptionListItem>
      <DescriptionListItem label="Note" />
    </DescriptionList>
  )
}
