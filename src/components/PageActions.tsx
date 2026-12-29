"use client"

import CheckIcon from "@healing-icons/react/outline/check"
import CopyIcon from "@healing-icons/react/outline/copy"
import FileContentIcon from "@healing-icons/react/outline/file-content"
import { usePathname } from "next/navigation"

import { CopyStatus, useCopy } from "@/components/CopyButton"
import { Button } from "@/registry/healing/ui/button"

async function download(href: string) {
  const response = await fetch(href)
  if (!response.ok) throw new Error(`${href}: ${response.status}`)
  return new Blob([await response.text()], { type: "text/plain" })
}

// Đưa trang docs cho trợ lý AI: chép hoặc mở bản Markdown của trang đang xem (scripts/docs-build.ts sinh sẵn). children: nút riêng của trang.
export function PageActions({ children }: { children?: React.ReactNode }) {
  const href = `${usePathname()}.md`
  const { copied, copy } = useCopy()

  return (
    <div className="-ml-(--button-padding-x-xs) flex flex-wrap items-center gap-xs print:hidden">
      {/* React đưa thẻ link lên head: công cụ đọc trang thấy ngay có bản Markdown. */}
      <link rel="alternate" type="text/markdown" href={href} />
      <Button
        hierarchy="tertiary"
        size="xs"
        iconLeading={copied ? <CheckIcon /> : <CopyIcon />}
        onClick={async () => {
          // Mất mạng hay bị chặn ghi: mở bản Markdown để chép tay.
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- tệp tĩnh, không phải trang của Next
          if (!(await copy(download(href)))) window.location.assign(href)
        }}
      >
        Chép bản Markdown
      </Button>
      <CopyStatus copied={copied} />
      <Button
        hierarchy="tertiary"
        size="xs"
        iconLeading={<FileContentIcon />}
        render={<a href={href} />}
      >
        Mở bản Markdown
      </Button>
      {children}
    </div>
  )
}
