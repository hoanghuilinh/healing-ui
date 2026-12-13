import type { Metadata } from "next"

import { ComingSoon } from "@/components/ComingSoon"

export const metadata: Metadata = { title: "Charts" }

export default function Page() {
  return <ComingSoon title="Charts" note="Biểu đồ dựng trên token màu của Healing UI: cột, đường, vùng, tròn, và các thẻ số liệu." />
}
