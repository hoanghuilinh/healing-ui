import type { Metadata } from "next"

import { ComingSoon } from "@/components/ComingSoon"

export const metadata: Metadata = { title: "Create" }

export default function Page() {
  return <ComingSoon title="Create" note="Công cụ tạo theme: chọn màu thương hiệu, bo góc, font và xuất token." />
}
