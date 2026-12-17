"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { ArrowLeftIcon, EnvelopeIcon, FlagCheckeredIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { InputOTP } from "@/registry/healing/ui/input-otp"
import { Link } from "@/registry/healing/ui/link"

// Block Email verification 01 theo Figma Email verification page 1269:2058 (step 1 đến 3): cột 360 giữa trang, các phần cách 32;
// đầu trang Featured icon lg gray modern; bước 2 Input OTP md 4 ô và nút lg cách 32; link gray "Back to log in".
// Khác Figma: bước 3 (đã xác minh) bỏ dòng "Didn’t receive the email?" vì không còn gì để gửi lại.

type Step = 1 | 2 | 3
const CODE_LENGTH = 4

export function EmailVerificationFlow({ email = "you@example.com", className, ...props }: React.ComponentProps<"div"> & { email?: string }) {
  const params = useSearchParams()
  const initial = Number(params.get("step"))
  const [step, setStep] = React.useState<Step>(initial >= 1 && initial <= 3 ? (initial as Step) : 1)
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
        <div className="flex flex-col gap-xl">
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

      <Link href="#log-in" hierarchy="gray" size="sm" iconLeading={<ArrowLeftIcon aria-hidden />}>
        Back to log in
      </Link>
    </div>
  )
}
