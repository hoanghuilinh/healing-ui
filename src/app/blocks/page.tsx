import type { Metadata } from "next"

import { ComingSoon } from "@/components/ComingSoon"

export const metadata: Metadata = { title: "Blocks" }

export default function Page() {
  return <ComingSoon title="Blocks" note="Khối giao diện ghép từ nhiều component: Data table, trang đăng nhập, bảng giá, phần đầu trang marketing." />
}
