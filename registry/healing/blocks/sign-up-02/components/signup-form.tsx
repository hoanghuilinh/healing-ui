"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import {
  RequirementItem,
  RequirementList,
} from "@/registry/healing/ui/requirement-list"
import { Separator } from "@/registry/healing/ui/separator"
import {
  SocialButton,
  SocialButtonGroup,
} from "@/registry/healing/ui/social-button"

// Phần dùng chung của block sign-up-02 đến 06 (Figma Sign up page 1277:1029, type card-separated, card-combined,
// simple-header-navigation, simple-social-login-leading, simple-social-logins).

/** Đầu trang: logomark 32 cách chữ 24 (simple-social-login-leading: 12, mobile 24), tiêu đề cách mô tả 12 (mobile 8). */
export function SignUpHeader({
  title = "Create an account",
  description,
  compact = false,
  className,
}: {
  title?: string
  description?: string
  /** Logomark sát tiêu đề hơn (12) từ tablet, như simple-social-login-leading. */
  compact?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4xl text-center",
        compact && "tablet:gap-xl",
        className
      )}
    >
      {/* Logo sản phẩm: thay khối này bằng logo thật (Figma Logomark 32). */}
      <div
        aria-hidden
        className="flex size-8 items-center justify-center rounded-md bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-5" />
      </div>
      <div className="flex flex-col gap-md tablet:gap-xl">
        <h1 className="text-display-xs font-semibold text-primary">{title}</h1>
        {description ? (
          <p className="text-md text-tertiary">{description}</p>
        ) : null}
      </div>
    </div>
  )
}

/**
 * Form đăng ký: tên, email, mật khẩu kèm điều kiện 8 ký tự (cách 20); nút Get started và Google, GitHub (cách 16); các khối
 * cách 24. Nối API đăng ký qua onSubmit, hoặc action (Server Action).
 */
export function SignUpForm({
  required = false,
  className,
  onSubmit,
  ...props
}: React.ComponentProps<"form"> & { required?: boolean }) {
  const id = React.useId()
  const [password, setPassword] = React.useState("")
  const longEnough = password.length >= 8
  return (
    <form
      onSubmit={(event) => {
        onSubmit?.(event)
        // Không có action thì đừng để trình duyệt tải lại trang.
        if (!props.action) event.preventDefault()
      }}
      className={cn("flex flex-col gap-4xl", className)}
      {...props}
    >
      <div className="flex flex-col gap-3xl">
        <Field size="md">
          <FieldLabel htmlFor={`${id}-name`} required={required}>
            Name
          </FieldLabel>
          <Input
            id={`${id}-name`}
            name="name"
            size="lg"
            placeholder="Enter your name"
            autoComplete="name"
            required
          />
        </Field>
        <Field size="md">
          <FieldLabel htmlFor={`${id}-email`} required={required}>
            Email
          </FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            size="lg"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
        </Field>
        <Field size="md">
          <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
          <PasswordInput
            id={`${id}-password`}
            name="password"
            size="lg"
            placeholder="Create a password"
            autoComplete="new-password"
            aria-describedby={`${id}-rules`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <RequirementList id={`${id}-rules`} size="md">
            <RequirementItem status={longEnough ? "met" : "pending"}>
              Must be at least 8 characters.
            </RequirementItem>
          </RequirementList>
        </Field>
      </div>
      <div className="flex flex-col gap-2xl">
        <Button type="submit" size="lg" className="w-full">
          Get started
        </Button>
        <SocialButtonGroup size="lg">
          <SocialButton social="google" theme="color" size="lg">
            Sign up with Google
          </SocialButton>
          <SocialButton social="github" theme="color" size="lg">
            Sign up with GitHub
          </SocialButton>
        </SocialButtonGroup>
      </div>
    </form>
  )
}

/** Đăng ký chỉ bằng email: ô email bắt buộc và nút Get started, cách 16. */
function EmailOnlyForm() {
  const id = React.useId()
  return (
    <form
      onSubmit={(event) => {
        // Nối API đăng ký của sản phẩm ở đây.
        event.preventDefault()
      }}
      className="flex flex-col gap-2xl"
    >
      <Field size="md">
        <FieldLabel htmlFor={`${id}-email`} required>
          Email
        </FieldLabel>
        <Input
          id={`${id}-email`}
          name="email"
          type="email"
          size="lg"
          placeholder="Enter your email"
          autoComplete="email"
          required
        />
      </Field>
      <Button type="submit" size="lg" className="w-full">
        Get started
      </Button>
    </form>
  )
}

const SOCIALS = [
  ["google", "Google"],
  ["github", "GitHub"],
  ["facebook", "Facebook"],
  ["apple", "Apple"],
] as const

/**
 * social-first (simple-social-login-leading): Google, GitHub; Divider; email.
 * email-first (simple-social-logins): email; Divider OR; Google, GitHub, Facebook, Apple. Các khối cách 24.
 * count, dividerLabel: đổi số nút và chữ trên Divider (split-quote-image-02: bốn nút, OR, rồi email).
 */
export function SignUpEmailSocial({
  order,
  count = order === "social-first" ? 2 : 4,
  dividerLabel = order === "social-first" ? undefined : "OR",
}: {
  order: "social-first" | "email-first"
  count?: 2 | 4
  dividerLabel?: string
}) {
  const group = (
    <SocialButtonGroup size="lg">
      {SOCIALS.slice(0, count).map(([social, name]) => (
        <SocialButton key={social} social={social} theme="color" size="lg">
          Sign up with {name}
        </SocialButton>
      ))}
    </SocialButtonGroup>
  )
  const divider = <Separator>{dividerLabel}</Separator>
  return order === "social-first" ? (
    <div className="flex flex-col gap-4xl">
      {group}
      {divider}
      <EmailOnlyForm />
    </div>
  ) : (
    <div className="flex flex-col gap-4xl">
      <EmailOnlyForm />
      {divider}
      {group}
    </div>
  )
}

/** Dòng chuyển sang đăng nhập. */
export function LogInPrompt({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex justify-center gap-xs text-sm text-tertiary",
        className
      )}
    >
      Already have an account?
      <Link href="#log-in" size="sm">
        Log in
      </Link>
    </p>
  )
}
