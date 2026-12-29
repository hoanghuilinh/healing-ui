import { EmailVerificationFlow } from "@/registry/healing/blocks/email-verification-01/components/email-verification-flow"

// Luồng xác minh email (Figma Email verification page): desktop đệm trên 96, mobile 48, lề 16.
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl pb-7xl tablet:px-3xl tablet:pt-10xl print:min-h-0">
      <EmailVerificationFlow />
    </main>
  )
}
