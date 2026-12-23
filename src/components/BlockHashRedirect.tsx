"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

/**
 * Link cũ /blocks#hero-05 (mô tả Figma, ghi chú của block đã cài) sang trang nhóm /blocks/hero#hero-05.
 * Phần sau dấu # không gửi lên máy chủ nên phải chuyển ở trình duyệt.
 */
export function BlockHashRedirect({ groups }: { groups: readonly string[] }) {
  const router = useRouter()
  React.useEffect(() => {
    const name = window.location.hash.slice(1)
    const group = name.replace(/-\d+$/, "")
    if (name !== group && groups.includes(group)) {
      router.replace(`/blocks/${group}#${name}`)
    }
  }, [groups, router])
  return null
}
