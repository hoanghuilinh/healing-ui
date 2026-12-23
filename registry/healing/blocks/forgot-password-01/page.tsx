import { Suspense } from "react"

import { ForgotPasswordFlow } from "@/registry/healing/blocks/forgot-password-01/components/forgot-password-flow"

// Luồng quên mật khẩu (Figma Forgot password page): desktop đệm trên 96, mobile 48, lề 16.
// Suspense: luồng đọc ?step= (useSearchParams) nên cần ranh giới khi trang dựng tĩnh.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl">
      <Suspense>
        <ForgotPasswordFlow />
      </Suspense>
    </main>
  )
}
