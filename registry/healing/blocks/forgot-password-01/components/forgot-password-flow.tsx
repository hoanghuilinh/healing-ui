"use client"

import * as React from "react"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import FlagCheckeredIcon from "@healing-icons/react/outline/flag-checkered"
import KeyIcon from "@healing-icons/react/outline/key"
import LockIcon from "@healing-icons/react/outline/lock"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import { RequirementItem, RequirementList } from "@/registry/healing/ui/requirement-list"

// Block Forgot password 01 theo Figma Forgot password page 1269:1186 (step 1 đến 4): cột 360 giữa trang, các phần cách 32;
// đầu trang Featured icon lg gray modern, tiêu đề, mô tả cách nhau 24 và 12 (mobile 8); form ô lg cách 20; nút lg; link gray "Back to log in".
// Bước 3 (đặt mật khẩu mới) thường mở từ link trong email: trang đọc ?step=3 (thay bằng route và token thật của sản phẩm).

const STEPS = [1, 2, 3, 4] as const

export type ForgotPasswordStep = (typeof STEPS)[number]

export const FORGOT_PASSWORD_STEPS = STEPS.length

const HEAD: Record<ForgotPasswordStep, { icon: React.ReactNode; title: string }> = {
  1: { icon: <KeyIcon />, title: "Forgot password?" },
  2: { icon: <EnvelopeIcon />, title: "Check your email" },
  3: { icon: <LockIcon />, title: "Set new password" },
  4: { icon: <FlagCheckeredIcon />, title: "Password reset" },
}

const SPECIAL = /[^A-Za-z0-9]/

const stepInUrl = () => {
  const step = new URLSearchParams(window.location.search).get("step")
  return STEPS.find((item) => String(item) === step) ?? 1
}

const noSubscribe = () => () => undefined

/**
 * Bước đang mở. HTML của máy chủ luôn là bước 1, nên trang có nội dung trước khi JavaScript chạy; ?step= (link trong email
 * mở thẳng bước 3) đọc ngay sau đó.
 */
export function useForgotPasswordStep() {
  const initial = React.useSyncExternalStore(noSubscribe, stepInUrl, () => 1 as const)
  const [step, setStep] = React.useState<ForgotPasswordStep>()
  return [step ?? initial, setStep] as const
}

type ForgotPasswordFlowProps = React.ComponentProps<"div"> & {
  /** Bước do trang giữ (useForgotPasswordStep), khi trang vẽ thêm tiến trình. Không truyền thì luồng tự giữ. */
  step?: ForgotPasswordStep
  onStepChange?: (step: ForgotPasswordStep) => void
}

export function ForgotPasswordFlow({ step: stepProp, onStepChange, className, ...props }: ForgotPasswordFlowProps) {
  const [own, setOwn] = useForgotPasswordStep()
  const step = stepProp ?? own
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const [resent, setResent] = React.useState(false)
  const id = React.useId()
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  // Sang bước mới: đưa focus về tiêu đề để trình đọc màn hình đọc màn mới.
  const go = (next: ForgotPasswordStep) => {
    setOwn(next)
    onStepChange?.(next)
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  const longEnough = password.length >= 8
  const special = SPECIAL.test(password)
  const mismatch = submitted && confirm !== password
  const ruleStatus = (ok: boolean) => (ok ? "met" : submitted ? "failed" : "pending")

  return (
    <div className={cn("flex w-full max-w-[360px] flex-col items-center gap-5xl text-center", className)} {...props}>
      <div className="flex flex-col items-center gap-4xl">
        <FeaturedIcon size="lg" type="modern" color="gray">
          {HEAD[step].icon}
        </FeaturedIcon>
        <div className="flex flex-col gap-md tablet:gap-xl">
          <h1 ref={headingRef} tabIndex={-1} className="text-display-xs font-semibold text-primary outline-none">
            {HEAD[step].title}
          </h1>
          <p className="text-md text-tertiary">
            {step === 1 && "No worries, we’ll send you reset instructions."}
            {step === 2 && (
              <>
                We sent a password reset link to
                <br />
                <span className="font-medium text-secondary">{email || "you@example.com"}</span>
              </>
            )}
            {step === 3 && "Your new password must be different to previously used passwords."}
            {step === 4 && "Your password has been successfully reset. Click below to log in magically."}
          </p>
        </div>
      </div>

      {step === 1 && (
        <form
          className="flex w-full flex-col gap-4xl text-start"
          onSubmit={(e) => {
            e.preventDefault()
            // Gọi API gửi email đặt lại mật khẩu ở đây.
            go(2)
          }}
        >
          <Field size="md">
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              size="lg"
              placeholder="Enter your email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Button type="submit" size="lg" className="w-full">
            Reset password
          </Button>
        </form>
      )}

      {step === 2 && (
        <div className="flex w-full flex-col gap-5xl">
          <Button size="lg" className="w-full" render={<a href="mailto:" />}>
            Open email app
          </Button>
          <p className="flex flex-wrap justify-center gap-xs text-sm text-tertiary">
            Didn’t receive the email?
            <Link size="sm" onClick={() => setResent(true)}>
              Click to resend
            </Link>
          </p>
          {/* Vùng thông báo cho trình đọc màn hình; sản phẩm thật có thể dùng Toast. */}
          <p role="status" className="sr-only">
            {resent ? "We sent the link again." : ""}
          </p>
        </div>
      )}

      {step === 3 && (
        <form
          noValidate
          className="flex w-full flex-col gap-4xl text-start"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
            // Gọi API đặt mật khẩu mới (kèm token trong link email) ở đây.
            if (longEnough && special && confirm === password) go(4)
          }}
        >
          <div className="flex flex-col gap-3xl">
            <Field size="md">
              <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
              <PasswordInput
                id={`${id}-password`}
                name="password"
                size="lg"
                autoComplete="new-password"
                aria-describedby={`${id}-rules`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Field>
            <Field size="md" invalid={mismatch}>
              <FieldLabel htmlFor={`${id}-confirm`}>Confirm password</FieldLabel>
              <PasswordInput
                id={`${id}-confirm`}
                name="confirm"
                size="lg"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
              {mismatch ? <FieldError>Passwords don’t match.</FieldError> : null}
            </Field>
            <RequirementList id={`${id}-rules`} size="md" className="gap-xl">
              <RequirementItem status={ruleStatus(longEnough)}>
                Must be at least 8 characters
              </RequirementItem>
              <RequirementItem status={ruleStatus(special)}>
                Must contain one special character
              </RequirementItem>
            </RequirementList>
          </div>
          <Button type="submit" size="lg" className="w-full">
            Reset password
          </Button>
        </form>
      )}

      {step === 4 && (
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
