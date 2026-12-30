"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import FlagCheckeredIcon from "@healing-icons/react/outline/flag-checkered"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { InputOTP } from "@/registry/healing/ui/input-otp"
import { Link } from "@/registry/healing/ui/link"

// Block Email verification 01 theo Figma Email verification page 1269:2058 (step 1 đến 3): cột 360 giữa trang, các phần cách 32;
// đầu trang Featured icon lg gray modern; bước 2 Input OTP md 4 ô và nút lg cách 32; link gray "Back to log in".
// Khác Figma: bước 3 (đã xác minh) bỏ dòng "Didn’t receive the email?" vì không còn gì để gửi lại.

const STEPS = [1, 2, 3] as const
type Step = (typeof STEPS)[number]
const CODE_LENGTH = 4

const stepInUrl = () => {
  const step = new URLSearchParams(window.location.search).get("step")
  return STEPS.find((item) => String(item) === step) ?? 1
}

const noSubscribe = () => () => undefined

export function EmailVerificationFlow({ email = "you@example.com", className, ...props }: React.ComponentProps<"div"> & { email?: string }) {
  // HTML của máy chủ luôn là bước 1, nên trang có nội dung trước khi JavaScript chạy; ?step= đọc ngay sau đó.
  const initial = React.useSyncExternalStore(noSubscribe, stepInUrl, () => 1 as const)
  const [chosen, setStep] = React.useState<Step>()
  const step = chosen ?? initial
  const [code, setCode] = React.useState("")
  const [invalid, setInvalid] = React.useState(false)
  const [resent, setResent] = React.useState(false)
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  // Sang bước mới: focus về tiêu đề để trình đọc màn hình đọc màn mới.
  const go = (next: Step) => {
    setStep(next)
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  const verify = () => {
    // Gọi API kiểm tra mã ở đây; mẫu này nhận mọi mã đủ 4 số.
    if (code.length === CODE_LENGTH) go(3)
    else setInvalid(true)
  }

  const resend = (
    <p className="flex flex-wrap justify-center gap-xs text-sm text-tertiary">
      Didn’t receive the email?
      <Link size="sm" onClick={() => setResent(true)}>
        Click to resend
      </Link>
      <span role="status" className="sr-only">
        {resent ? "We sent the email again." : ""}
      </span>
    </p>
  )

  return (
    <div className={cn("flex w-full max-w-[360px] flex-col items-center gap-5xl text-center", className)} {...props}>
      <div className="flex flex-col items-center gap-4xl">
        <FeaturedIcon size="lg" type="modern" color="gray">
          {step === 3 ? <FlagCheckeredIcon /> : <EnvelopeIcon />}
        </FeaturedIcon>
        <div className="flex flex-col gap-md tablet:gap-xl">
          <h1 ref={headingRef} tabIndex={-1} className="text-display-xs font-semibold text-primary outline-none">
            {step === 3 ? "Email verified" : "Check your email"}
          </h1>
          <p className="text-md text-tertiary">
            {step === 3 ? (
              "Your email has been successfully verified. Please click below to log in magically."
            ) : (
              <>
                We sent a verification link to
                <br />
                <span className="font-medium text-secondary">{email}</span>
              </>
            )}
          </p>
        </div>
      </div>

      {step === 1 && (
        <Button size="lg" className="w-full" onClick={() => go(2)}>
          Enter code manually
        </Button>
      )}

      {step === 2 && (
        <>
          <form
            className="flex w-full flex-col items-center gap-5xl"
            onSubmit={(e) => {
              e.preventDefault()
              verify()
            }}
          >
            <Field invalid={invalid} className="items-center">
              <FieldLabel className="sr-only">Verification code</FieldLabel>
              <InputOTP
                length={CODE_LENGTH}
                size="md"
                value={code}
                onValueChange={(v) => {
                  setCode(v)
                  setInvalid(false)
                }}
                autoComplete="one-time-code"
              />
              {invalid ? <FieldError>Enter all {CODE_LENGTH} digits.</FieldError> : null}
            </Field>
            <Button type="submit" size="lg" className="w-full">
              Verify email
            </Button>
          </form>
          {resend}
        </>
      )}

      {step === 3 && (
        <Button size="lg" className="w-full" render={<a href="#log-in" />}>
          Continue
        </Button>
      )}

      <Link href="#log-in" hierarchy="gray" size="sm" iconLeading={<ArrowLeftIcon className="rtl:-scale-x-100" aria-hidden />}>
        Back to log in
      </Link>
    </div>
  )
}
