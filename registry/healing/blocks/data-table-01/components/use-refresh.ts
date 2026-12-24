"use client"

import * as React from "react"

/** Tải lại giả để thấy khung chờ. Dữ liệu thật: loading là trạng thái đang tải của lần gọi máy chủ. */
export function useRefresh() {
  const [loading, setLoading] = React.useState(false)
  React.useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [loading])
  return { loading, refresh: () => setLoading(true) }
}
