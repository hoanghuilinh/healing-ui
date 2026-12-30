"use client"

import * as React from "react"
import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import {
  SocialButton,
  SocialButtonGroup,
} from "@/registry/healing/ui/social-button"

// Phần dùng chung của block log-in-02 (card-separated) và log-in-03 (card-combined), Figma Log in page 1267:132397.

/** Đầu trang: logo 32, tiêu đề, mô tả; cách nhau 24 (tiêu đề và mô tả cách 12, mobile 8). */
export function LoginHeader({
  title,
  description,
  className,
}: {
  title: string
  description: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4xl text-center",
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
        <p className="text-md text-tertiary">{description}</p>
      </div>
    </div>
  )
}

/**
 * Form đăng nhập: email, mật khẩu (cách 20); hàng Remember · Forgot password; nút lg và Google, GitHub (cách 16). Các khối
 * cách 24. Nối API đăng nhập qua onSubmit, hoặc action (Server Action). required: dấu bắt buộc ở nhãn Email (log-in-03).
 */
export function LoginForm({
  required = false,
  className,
  onSubmit,
  ...props
}: React.ComponentProps<"form"> & { required?: boolean }) {
  const id = React.useId()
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
            placeholder="••••••••"
            required
          />
        </Field>
      </div>
      <div className="flex items-center justify-between gap-xl">
        <Field orientation="horizontal" size="sm">
          <Checkbox name="remember" />
          <FieldLabel>Remember for 30 days</FieldLabel>
        </Field>
        <Link href="#forgot-password" size="sm" className="shrink-0">
          Forgot password
        </Link>
      </div>
      <div className="flex flex-col gap-2xl">
        <Button type="submit" size="lg" className="w-full">
          Sign in
        </Button>
        <SocialButtonGroup size="lg">
          <SocialButton social="google" theme="color" size="lg">
            Sign in with Google
          </SocialButton>
          <SocialButton social="github" theme="color" size="lg">
            Sign in with GitHub
          </SocialButton>
        </SocialButtonGroup>
      </div>
    </form>
  )
}

/** Dòng chuyển sang đăng ký. */
export function SignUpPrompt({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex justify-center gap-xs text-sm text-tertiary",
        className
      )}
    >
      Don’t have an account?
      <Link href="#sign-up" size="sm">
        Sign up
      </Link>
    </p>
  )
}
