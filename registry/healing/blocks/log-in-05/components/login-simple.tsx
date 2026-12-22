"use client"

import * as React from "react"
import { AsteriskIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import {
  LoginForm,
  SignUpPrompt,
} from "@/registry/healing/blocks/log-in-02/components/login-form"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import { Separator } from "@/registry/healing/ui/separator"
import {
  SocialButton,
  SocialButtonGroup,
} from "@/registry/healing/ui/social-button"

// Phần dùng chung của block log-in-05 (Figma Log in page 1267:132397, type simple-minimal), log-in-06
// (simple-social-login-leading) và log-in-08 (simple-illustration). Cột 360, các khối cách 32.

/** Logomark tạm (khối brand có AsteriskIcon), thay bằng logo thật của sản phẩm. */
function Logomark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-solid text-fg-white",
        className
      )}
    >
      <AsteriskIcon className="size-5" />
    </span>
  )
}

/** Figma Logo md: logomark 32 và chữ, cách 8. */
function Logo() {
  return (
    <a
      href="#home"
      className="flex w-fit items-center gap-md rounded-xs outline-none focus-visible:shadow-focus-ring"
    >
      <Logomark />
      <span className="text-lg font-semibold text-primary">Healing UI</span>
    </a>
  )
}

/** Hình mây có biểu tượng đăng nhập (Figma Illustration style cloud size sm), màu theo token. */
function LoginIllustration({ className }: { className?: string }) {
  const id = React.useId()
  const stops = (
    <>
      <stop stopColor="var(--color-utility-neutral-200)" />
      <stop offset="0.35" stopColor="var(--color-bg-secondary)" />
    </>
  )
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 154 121"
      fill="none"
      className={cn("h-auto", className)}
    >
      <g fill="var(--color-bg-tertiary)">
        <circle cx="77" cy="52" r="52" />
        <circle cx="22" cy="19" r="5" />
        <circle cx="19" cy="109" r="7" />
        <circle cx="146" cy="35" r="7" />
        <circle cx="135" cy="8" r="4" />
      </g>
      <g filter={`url(#${id}-shadow)`}>
        <path
          d="M78.6 16C67.8 16 58.3 21.3 52.5 29.5C50.6 29 48.6 28.8 46.6 28.8C32.5 28.8 21 40.3 21 54.4C21 68.5 32.5 80 46.6 80L110.6 80C123 80 133 70 133 57.6C133 45.2 123 35.2 110.6 35.2C109.7 35.2 108.9 35.3 108 35.3C103.1 24 91.8 16 78.6 16Z"
          fill="var(--color-bg-secondary)"
          stroke="var(--color-alpha-black-10)"
          strokeWidth="1"
        />
        <circle cx="46.6" cy="54.4" r="25.6" fill={`url(#${id}-g0)`} />
        <circle cx="78.6" cy="48" r="32" fill={`url(#${id}-g1)`} />
        <circle cx="110.6" cy="57.6" r="22.4" fill={`url(#${id}-g2)`} />
      </g>
      <circle cx="77" cy="86" r="24" fill="var(--color-alpha-black-20)" />
      <g fill="var(--color-white)">
        <path d="M69 87.75V86.25C69 85.84 69.34 85.5 69.75 85.5C70.16 85.5 70.5 85.84 70.5 86.25V87.75C70.5 88.44 71.06 89 71.75 89H77.25C77.94 89 78.5 88.44 78.5 87.75V78.25C78.5 77.56 77.94 77 77.25 77H71.75C71.06 77 70.5 77.56 70.5 78.25V79.75C70.5 80.16 70.16 80.5 69.75 80.5C69.34 80.5 69 80.16 69 79.75V78.25C69 76.73 70.23 75.5 71.75 75.5H77.25C78.77 75.5 80 76.73 80 78.25V87.75C80 89.27 78.77 90.5 77.25 90.5H71.75C70.23 90.5 69 89.27 69 87.75Z" />
        <path d="M71.97 79.72C72.26 79.43 72.74 79.43 73.03 79.72L75.78 82.47C76.07 82.76 76.07 83.24 75.78 83.53L73.03 86.28C72.74 86.57 72.26 86.57 71.97 86.28C71.68 85.99 71.68 85.51 71.97 85.22L74.19 83L71.97 80.78C71.68 80.49 71.68 80.01 71.97 79.72Z" />
        <path d="M75.25 82.25C75.66 82.25 76 82.59 76 83C76 83.41 75.66 83.75 75.25 83.75H66.75C66.34 83.75 66 83.41 66 83C66 82.59 66.34 82.25 66.75 82.25H75.25Z" />
      </g>
      <defs>
        <filter
          id={`${id}-shadow`}
          x="0"
          y="10"
          width="154"
          height="111"
          filterUnits="userSpaceOnUse"
        >
          <feDropShadow
            dy="20"
            stdDeviation="12"
            floodColor="var(--color-black)"
            floodOpacity="0.08"
          />
        </filter>
        <linearGradient
          id={`${id}-g0`}
          x1="26.9"
          y1="37.5"
          x2="72.2"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          {stops}
        </linearGradient>
        <linearGradient
          id={`${id}-g1`}
          x1="54"
          y1="26.9"
          x2="110.6"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          {stops}
        </linearGradient>
        <linearGradient
          id={`${id}-g2`}
          x1="93.4"
          y1="42.8"
          x2="133"
          y2="80"
          gradientUnits="userSpaceOnUse"
        >
          {stops}
        </linearGradient>
      </defs>
    </svg>
  )
}

function TitleGroup({ description = true }: { description?: boolean }) {
  return (
    <div className="flex flex-col gap-md tablet:gap-xl">
      <h1 className="text-display-xs font-semibold text-primary">
        Log in to your account
      </h1>
      {description ? (
        <p className="text-md text-tertiary">
          Welcome back! Please enter your details.
        </p>
      ) : null}
    </div>
  )
}

const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  // Nối API đăng nhập của sản phẩm ở đây.
  event.preventDefault()
}

export type LoginSimpleVariant = "minimal" | "social-leading" | "illustration"

/**
 * minimal: logo có chữ (cách tiêu đề 64, mobile 32), nhãn bắt buộc, không hàng Remember; cuối là Sign up và Forgot password (cách 12).
 * social-leading: logomark và tiêu đề (cách 12, mobile 24), nút Google, GitHub trước; Divider; email và Continue with email
 * (cách 16); link Continue with SAML SSO.
 * illustration: hình mây 152 (mobile 124) thay logo, cách tiêu đề 32; form như log-in-02.
 */
export function LoginSimple({
  variant = "minimal",
  className,
  ...props
}: React.ComponentProps<"div"> & { variant?: LoginSimpleVariant }) {
  const id = React.useId()
  return (
    <div
      className={cn("flex w-full max-w-[360px] flex-col gap-5xl", className)}
      {...props}
    >
      {variant === "minimal" ? (
        <>
          <div className="flex flex-col items-center gap-5xl text-center tablet:gap-8xl">
            <Logo />
            <TitleGroup />
          </div>
          <form onSubmit={onSubmit} className="flex flex-col gap-4xl">
            <div className="flex flex-col">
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
              <Field size="md">
                <FieldLabel htmlFor={`${id}-password`} required>
                  Password
                </FieldLabel>
                <PasswordInput
                  id={`${id}-password`}
                  name="password"
                  size="lg"
                  placeholder="••••••••"
                  toggleLabel="Show password"
                  required
                />
              </Field>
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
          <div className="flex flex-col items-center gap-xl">
            <SignUpPrompt />
            <Link href="#forgot-password" size="sm">
              Forgot password
            </Link>
          </div>
        </>
      ) : null}

      {variant === "social-leading" ? (
        <>
          <div className="flex flex-col items-center gap-4xl text-center tablet:gap-xl">
            <Logomark />
            <TitleGroup description={false} />
          </div>
          <div className="flex flex-col gap-4xl">
            <SocialButtonGroup size="lg">
              <SocialButton social="google" theme="color" size="lg">
                Continue with Google
              </SocialButton>
              <SocialButton social="github" theme="color" size="lg">
                Continue with GitHub
              </SocialButton>
            </SocialButtonGroup>
            <Separator />
            <form onSubmit={onSubmit} className="flex flex-col gap-2xl">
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
                Continue with email
              </Button>
            </form>
          </div>
          <Link href="#sso" size="sm" className="self-center">
            Continue with SAML SSO
          </Link>
        </>
      ) : null}

      {variant === "illustration" ? (
        <>
          <div className="flex flex-col items-center gap-5xl text-center">
            <LoginIllustration className="h-[96px] w-[124px] tablet:h-[118px] tablet:w-[152px]" />
            <TitleGroup />
          </div>
          <LoginForm />
          <SignUpPrompt />
        </>
      ) : null}
    </div>
  )
}
