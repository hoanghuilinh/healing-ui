import { Suspense } from "react"

import { EmailVerificationFlow } from "@/registry/healing/blocks/email-verification-01/components/email-verification-flow"

// Luồng xác minh email (Figma Email verification page): desktop đệm trên 96, mobile 48, lề 16.
// Suspense: luồng đọc ?step= (useSearchParams) nên cần ranh giới khi trang dựng tĩnh.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl">
      <Suspense>
        <EmailVerificationFlow />
      </Suspense>
    </main>
  )
}
