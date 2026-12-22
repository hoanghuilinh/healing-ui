"use client"

import * as React from "react"
import { AsteriskIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import {
  RequirementItem,
  RequirementList,
} from "@/registry/healing/ui/requirement-list"
import {
  SocialButton,
  SocialButtonGroup,
} from "@/registry/healing/ui/social-button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/healing/ui/tabs"

// Form đăng nhập và đăng ký dùng chung cho block log-in-01 (Figma Log in page 1267:132397, type simple) và sign-up-01
// (Figma Sign up page 1277:1029, type simple): cột 360 giữa trang; đầu trang (logo 32, tiêu đề, mô tả, Tabs track-compact
// Sign up · Log in) cách nhau 24; form ô lg cách nhau 20; hàng Remember · Forgot password (đăng nhập) hoặc điều kiện mật khẩu
// (đăng ký); nút lg và nhóm nút mạng xã hội cách nhau 16; dòng chuyển tab cuối.

const COPY = {
  login: {
    title: "Log in to your account",
    description: "Welcome back! Please enter your details.",
    submit: "Sign in",
    social: "Sign in with",
    switchText: "Don’t have an account?",
    switchAction: "Sign up",
  },
  signup: {
    title: "Create an account",
    description: "Start your 30-day free trial.",
    submit: "Get started",
    social: "Sign up with",
    switchText: "Already have an account?",
    switchAction: "Log in",
  },
} as const

type Mode = keyof typeof COPY

const SPECIAL = /[^A-Za-z0-9]/

type AuthFormProps = React.ComponentProps<"div"> & {
  defaultMode?: Mode
  /** Thêm class cho logomark (log-in-07 ẩn logomark từ tablet vì logo đã ở thanh trên). */
  logoClassName?: string
  /** Kiểu Tabs Sign up · Log in: track-compact (mặc định) hoặc track (log-in-07). */
  tabsType?: "track-compact" | "track"
  /** Thêm class cho dòng chuyển tab cuối (log-in-07 ẩn nó từ tablet). */
  switchClassName?: string
  /** Điều kiện mật khẩu khi đăng ký: all (8 ký tự và ký tự đặc biệt, dưới ô) hoặc length (chỉ 8 ký tự, trong Field; sign-up-04). */
  passwordRules?: "all" | "length"
}

export function AuthForm({
  defaultMode = "login",
  logoClassName,
  tabsType = "track-compact",
  switchClassName,
  passwordRules = "all",
  className,
  children,
  ...props
}: AuthFormProps) {
  const [mode, setMode] = React.useState<Mode>(defaultMode)
  const [newPassword, setNewPassword] = React.useState("")
  const longEnough = newPassword.length >= 8
  const special = SPECIAL.test(newPassword)
  const copy = COPY[mode]
  const id = React.useId()
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Nối API đăng nhập của sản phẩm ở đây.
    event.preventDefault()
  }

  return (
    <div
      className={cn("flex w-full max-w-[360px] flex-col gap-5xl", className)}
      {...props}
    >
      <Tabs
        value={mode}
        onValueChange={(value) => setMode(value as Mode)}
        className="gap-5xl"
      >
        <div className="flex flex-col items-center gap-4xl text-center">
          {/* Logo sản phẩm: thay khối này bằng logo thật (Figma Logomark 32). */}
          <div
            aria-hidden
            className={cn(
              "flex size-8 items-center justify-center rounded-md bg-brand-solid text-fg-white",
              logoClassName
            )}
          >
            <AsteriskIcon className="size-5" />
          </div>
          <div className="flex flex-col gap-md tablet:gap-xl">
            <h1 className="text-display-xs font-semibold text-primary">
              {copy.title}
            </h1>
            <p className="text-md text-tertiary">{copy.description}</p>
          </div>
          <TabsList
            type={tabsType}
            size="md"
            fullWidth
            aria-label="Account"
            className="w-full"
          >
            <TabsTrigger value="signup">Sign up</TabsTrigger>
            <TabsTrigger value="login">Log in</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="login">
          <form onSubmit={onSubmit} className="flex flex-col gap-4xl">
            <div className="flex flex-col gap-3xl">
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
                />
              </Field>
              <Field size="md">
                <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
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
                {copy.submit}
              </Button>
              <SocialButtonGroup size="lg">
                <SocialButton social="google" theme="color" size="lg">
                  {copy.social} Google
                </SocialButton>
                <SocialButton social="github" theme="color" size="lg">
                  {copy.social} GitHub
                </SocialButton>
              </SocialButtonGroup>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="signup">
          <form onSubmit={onSubmit} className="flex flex-col gap-4xl">
            <div className="flex flex-col gap-3xl">
              <Field size="md">
                <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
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
                <FieldLabel htmlFor={`${id}-new-email`}>Email</FieldLabel>
                <Input
                  id={`${id}-new-email`}
                  name="email"
                  type="email"
                  size="lg"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </Field>
              <Field size="md">
                <FieldLabel htmlFor={`${id}-new-password`}>Password</FieldLabel>
                <PasswordInput
                  id={`${id}-new-password`}
                  name="password"
                  size="lg"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  toggleLabel="Show password"
                  aria-describedby={`${id}-rules`}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                {passwordRules === "length" ? (
                  <RequirementList id={`${id}-rules`} size="md">
                    <RequirementItem
                      status={longEnough ? "met" : "pending"}
                      statusLabel={longEnough ? "met" : "not met"}
                    >
                      Must be at least 8 characters.
                    </RequirementItem>
                  </RequirementList>
                ) : null}
              </Field>
              {passwordRules === "all" ? (
                <RequirementList
                  id={`${id}-rules`}
                  size="md"
                  className="gap-xl"
                >
                  <RequirementItem
                    status={longEnough ? "met" : "pending"}
                    statusLabel={longEnough ? "met" : "not met"}
                  >
                    Must be at least 8 characters
                  </RequirementItem>
                  <RequirementItem
                    status={special ? "met" : "pending"}
                    statusLabel={special ? "met" : "not met"}
                  >
                    Must contain one special character
                  </RequirementItem>
                </RequirementList>
              ) : null}
            </div>
            <div className="flex flex-col gap-2xl">
              <Button type="submit" size="lg" className="w-full">
                {copy.submit}
              </Button>
              <SocialButtonGroup size="lg">
                <SocialButton social="google" theme="color" size="lg">
                  {copy.social} Google
                </SocialButton>
                <SocialButton social="github" theme="color" size="lg">
                  {copy.social} GitHub
                </SocialButton>
              </SocialButtonGroup>
            </div>
          </form>
        </TabsContent>
      </Tabs>

      <p
        className={cn(
          "flex justify-center gap-xs text-sm text-tertiary",
          switchClassName
        )}
      >
        {copy.switchText}
        <Link
          size="sm"
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          {copy.switchAction}
        </Link>
      </p>
      {children}
    </div>
  )
}
