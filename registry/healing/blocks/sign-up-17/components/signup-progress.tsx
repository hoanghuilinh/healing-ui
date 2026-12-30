"use client"

import * as React from "react"
import Flag5Icon from "@healing-icons/react/outline/flag-5"
import KeyIcon from "@healing-icons/react/outline/key"
import Sparkle2Icon from "@healing-icons/react/outline/sparkle-2"
import UserIcon from "@healing-icons/react/outline/user"
import UsersPlusIcon from "@healing-icons/react/outline/users-plus"

import {
  Logomark,
  PageDots,
  ProgressSidebar,
} from "@/registry/healing/blocks/sign-up-17/components/progress-sidebar"
import { cn } from "@/registry/healing/lib/utils"
import { Button } from "@/registry/healing/ui/button"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { PasswordInput } from "@/registry/healing/ui/password-input"
import {
  RequirementItem,
  RequirementList,
} from "@/registry/healing/ui/requirement-list"
import { Step, Steps } from "@/registry/healing/ui/steps"

// Block sign-up-17 đến 21 (Figma Sign up page 1277:1029, type sidebar-progress-01, 02, simple-progress-01, 02, 03): bước
// "Choose a password" của quy trình đăng ký nhiều bước. sidebar-progress: từ 1024 có cột trái 384 (logo, Steps icons-with-text,
// chân trang); 01 nền bg-secondary, featured icon chìa khoá và chấm phân trang ngay dưới form; 02 nền brand, Steps số, thanh phân
// trang ở đáy. simple-progress: form giữa trang, Steps ở đáy (01 minimal, 02 icons-centered, 03 text-with-line).
// Dưới 1024 (sidebar) không còn cột trái, chỉ form và phân trang như bản mobile Figma.

export type SignUpProgressVariant =
  "sidebar-01" | "sidebar-02" | "simple-01" | "simple-02" | "simple-03"

const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  // Nối API đăng ký của sản phẩm ở đây.
  event.preventDefault()
}

/** Form mật khẩu: hai ô cách 20 (ô đầu có điều kiện 8 ký tự khi rules), nút Continue cách 24. */
function PasswordForm({ rules }: { rules: boolean }) {
  const id = React.useId()
  const [password, setPassword] = React.useState("")
  const longEnough = password.length >= 8
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4xl">
      <div className="flex flex-col gap-3xl">
        <Field size="md">
          <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
          <PasswordInput
            id={`${id}-password`}
            name="password"
            size="lg"
            placeholder="Create a password"
            autoComplete="new-password"
            aria-describedby={rules ? `${id}-rules` : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {rules ? (
            <RequirementList id={`${id}-rules`} size="md">
              <RequirementItem status={longEnough ? "met" : "pending"}>
                Must be at least 8 characters.
              </RequirementItem>
            </RequirementList>
          ) : null}
        </Field>
        <Field size="md">
          {/* Figma ghi "Password" ở cả hai ô; code đặt "Confirm password" để hai ô có tên khác nhau. */}
          <FieldLabel htmlFor={`${id}-confirm`}>Confirm password</FieldLabel>
          <PasswordInput
            id={`${id}-confirm`}
            name="confirm-password"
            size="lg"
            placeholder="Confirm password"
            autoComplete="new-password"
            required
          />
        </Field>
      </div>
      <Button type="submit" size="lg" className="w-full">
        Continue
      </Button>
    </form>
  )
}

/** Đầu form: biểu tượng, cách chữ 24 (từ tablet 32); tiêu đề Text xl (từ tablet Display xs) cách mô tả 8 (12); cách form 32. */
function PasswordStep({
  featured,
  rules,
  wide,
}: {
  featured: boolean
  rules: boolean
  /** Khoảng cách lớn tính theo mốc desktop (bố cục sidebar) thay vì tablet. */
  wide: boolean
}) {
  return (
    <div className="flex w-full max-w-[361px] flex-col gap-5xl tablet:max-w-[360px]">
      <div
        className={cn(
          "flex flex-col items-center gap-4xl text-center",
          wide ? "desktop:gap-5xl" : "tablet:gap-5xl"
        )}
      >
        {featured ? (
          <FeaturedIcon size="xl" type="modern" color="gray">
            <KeyIcon />
          </FeaturedIcon>
        ) : (
          <Logomark />
        )}
        <div
          className={cn(
            "flex flex-col gap-md",
            wide ? "desktop:gap-xl" : "tablet:gap-xl"
          )}
        >
          <h1
            className={cn(
              "text-xl font-semibold text-primary",
              wide ? "desktop:text-display-xs" : "tablet:text-display-xs"
            )}
          >
            Choose a password
          </h1>
          <p className="text-md text-tertiary">
            Must be at least 8 characters.
          </p>
        </div>
      </div>
      <PasswordForm rules={rules} />
    </div>
  )
}

function SidebarSteps({ onBrand }: { onBrand: boolean }) {
  return onBrand ? (
    <Steps
      layout="vertical"
      indicator="number"
      current={1}
      aria-label="Sign up steps"
    >
      <Step title="Title" description="Description" />
      <Step title="Choose a password" description="Choose a secure password" />
      <Step
        title="Invite your team"
        description="Start collaborating with your team"
      />
      <Step title="Title" description="Description" />
    </Steps>
  ) : (
    <Steps
      layout="vertical"
      indicator="icon"
      current={2}
      aria-label="Sign up steps"
    >
      <Step title="Title" description="Description" icon={<UserIcon />} />
      <Step title="Title" description="Description" icon={<Flag5Icon />} />
      <Step
        title="Choose a password"
        description="Choose a secure password"
        icon={<UserIcon />}
      />
      <Step title="Title" description="Description" icon={<Sparkle2Icon />} />
    </Steps>
  )
}

function BottomSteps({
  variant,
}: {
  variant: "simple-01" | "simple-02" | "simple-03"
}) {
  if (variant === "simple-01") {
    return (
      <Steps
        layout="minimal"
        indicator="dot"
        current={2}
        aria-label="Sign up steps"
      >
        <Step title="Your details" />
        <Step title="Verify email" />
        <Step title="Choose a password" />
        <Step title="Invite your team" />
      </Steps>
    )
  }
  if (variant === "simple-02") {
    return (
      <Steps
        layout="horizontal"
        indicator="icon"
        current={1}
        aria-label="Sign up steps"
      >
        <Step title="Title" description="Description" icon={<UserIcon />} />
        <Step
          title="Choose a password"
          description="Choose a secure password"
          icon={<UserIcon />}
        />
        <Step
          title="Title"
          description="Description"
          icon={<UsersPlusIcon />}
        />
        <Step title="Title" description="Description" icon={<Sparkle2Icon />} />
      </Steps>
    )
  }
  return (
    <Steps layout="line" current={1} aria-label="Sign up steps">
      <Step title="Title" description="Description" />
      <Step title="Choose a password" description="Choose a secure password" />
      <Step title="Title" description="Description" />
      <Step title="Title" description="Description" />
    </Steps>
  )
}

export function SignUpProgress({
  variant,
}: {
  variant: SignUpProgressVariant
}) {
  if (variant === "sidebar-01" || variant === "sidebar-02") {
    const brand = variant === "sidebar-02"
    return (
      <div className="flex min-h-svh bg-primary print:min-h-0">
        <ProgressSidebar label="Sign up progress" onBrand={brand}>
          <SidebarSteps onBrand={brand} />
        </ProgressSidebar>
        <main className="flex min-w-0 flex-1 flex-col items-center px-2xl pt-7xl pb-7xl desktop:pt-[160px] desktop:pb-8xl">
          <PasswordStep featured={!brand} rules wide />
          <div
            className={cn(
              "mt-auto pt-6xl",
              !brand && "desktop:mt-9xl desktop:pt-0"
            )}
          >
            <PageDots
              count={6}
              current={brand ? 2 : 3}
              style={brand ? "line" : "dot"}
            />
          </div>
        </main>
      </div>
    )
  }
  return (
    <main
      className={cn(
        "flex min-h-svh flex-col items-center bg-primary px-2xl pt-7xl tablet:px-5xl tablet:pt-10xl tablet:pb-8xl print:min-h-0",
        variant === "simple-02" ? "pb-4xl" : "pb-7xl"
      )}
    >
      <PasswordStep
        featured={false}
        rules={variant === "simple-03"}
        wide={false}
      />
      <div className="mt-auto w-full max-w-[1240px] pt-6xl">
        <BottomSteps variant={variant} />
      </div>
    </main>
  )
}
