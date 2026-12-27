"use client"

import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"
import LinkIcon from "@healing-icons/react/outline/link"

import { FeaturedCard } from "@/registry/healing/blocks/sidebar-card-01/components/featured-card"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Input } from "@/registry/healing/ui/input"

const INVITE_LINK = "https://example.com/invite/olivia"

// Figma .Nav featured card type=referral-link: ô 176 cạnh nút chép, cách 4. Bấm vào ô thì chọn cả liên kết để tự chép được khi trình
// duyệt chặn bộ nhớ tạm.
export function ReferralCard() {
  const [result, setResult] = React.useState<"copied" | "failed">()
  // Dấu tích về lại nút chép sau 2 giây; câu báo lỗi thì ở lại cho kịp đọc.
  React.useEffect(() => {
    if (result !== "copied") return
    const timer = window.setTimeout(() => setResult(undefined), 2000)
    return () => window.clearTimeout(timer)
  }, [result])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INVITE_LINK)
      setResult("copied")
    } catch {
      setResult("failed")
    }
  }
  return (
    <FeaturedCard
      outline
      title="Invite a friend"
      description="You both get a free month when they join."
      media={
        <FeaturedIcon type="modern" color="gray">
          <LinkIcon />
        </FeaturedIcon>
      }
    >
      <div>
        <div className="flex items-center gap-xs">
          <Input
            size="sm"
            readOnly
            aria-label="Invite link"
            value={INVITE_LINK}
            onFocus={(event) => event.currentTarget.select()}
            className="min-w-0 flex-1 text-ellipsis"
          />
          <IconButton
            size="sm"
            hierarchy="tertiary"
            icon={result === "copied" ? <CheckIcon /> : <CopyIcon />}
            accessibleLabel="Copy invite link"
            onClick={copy}
          />
        </div>
        <p
          role="status"
          className={
            result === "failed" ? "pt-sm text-sm text-error-primary" : "sr-only"
          }
        >
          {result === "copied" ? "Link copied" : null}
          {result === "failed"
            ? "Couldn’t copy. Select the link and copy it."
            : null}
        </p>
      </div>
    </FeaturedCard>
  )
}
