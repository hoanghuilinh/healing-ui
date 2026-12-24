import { Suspense } from "react"

import { ForgotPasswordProgress } from "@/registry/healing/blocks/forgot-password-02/components/forgot-password-progress"

// Luồng quên mật khẩu có cột tiến trình (Figma Forgot password page step sidebar-version).
// Suspense: luồng đọc ?step= (useSearchParams) nên cần ranh giới khi trang dựng tĩnh.
export default function Page() {
  return (
    <Suspense>
      <ForgotPasswordProgress />
    </Suspense>
  )
}
