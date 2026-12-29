"use client"

import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import FlagCheckeredIcon from "@healing-icons/react/outline/flag-checkered"
import KeyIcon from "@healing-icons/react/outline/key"
import LockIcon from "@healing-icons/react/outline/lock"

import {
  FORGOT_PASSWORD_STEPS,
  ForgotPasswordFlow,
  useForgotPasswordStep,
} from "@/registry/healing/blocks/forgot-password-01/components/forgot-password-flow"
import {
  PageDots,
  ProgressSidebar,
} from "@/registry/healing/blocks/sign-up-17/components/progress-sidebar"
import { Step, Steps } from "@/registry/healing/ui/steps"

// Block Forgot password 02 (Figma Forgot password page 1269:1186, step sidebar-version): luồng của forgot-password-01, thêm cột
// trái 384 có Steps dọc và các chấm phân trang cách link 32. Cột, chấm và form đi cùng nhau qua đủ 4 bước của luồng.
// Dưới 1024 px bỏ cột trái, chấm nằm ở đáy như bản mobile Figma.

export function ForgotPasswordProgress() {
  const [step, setStep] = useForgotPasswordStep()
  return (
    <div className="flex min-h-svh bg-primary print:min-h-0">
      <ProgressSidebar label="Password reset progress">
        <Steps
          layout="vertical"
          indicator="icon"
          current={step - 1}
          aria-label="Password reset steps"
        >
          <Step
            title="Your email"
            description="Enter the email you signed up with"
            icon={<KeyIcon />}
          />
          <Step
            title="Check your inbox"
            description="Open the link we sent you"
            icon={<EnvelopeIcon />}
          />
          <Step
            title="New password"
            description="Choose a secure password"
            icon={<LockIcon />}
          />
          <Step
            title="All set"
            description="Log in with your new password"
            icon={<FlagCheckeredIcon />}
          />
        </Steps>
      </ProgressSidebar>
      <main className="flex min-w-0 flex-1 flex-col items-center px-2xl pt-7xl pb-7xl desktop:pt-[160px]">
        <ForgotPasswordFlow step={step} onStepChange={setStep} />
        <div className="mt-auto pt-6xl desktop:mt-5xl desktop:pt-0">
          <PageDots count={FORGOT_PASSWORD_STEPS} current={step} />
        </div>
      </main>
    </div>
  )
}
