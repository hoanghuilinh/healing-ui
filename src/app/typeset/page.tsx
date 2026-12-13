import type { Metadata } from "next"

import { ComingSoon } from "@/components/ComingSoon"

export const metadata: Metadata = { title: "Typeset" }

export default function Page() {
  return <ComingSoon title="Typeset" note="Bộ kiểu chữ cho trang nội dung dài: tiêu đề, đoạn văn, danh sách, trích dẫn, bảng." />
}
