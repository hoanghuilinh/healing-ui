"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"
import {
  LoginHeader,
  SignUpPrompt,
} from "@/registry/healing/blocks/log-in-02/components/login-form"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Separator } from "@/registry/healing/ui/separator"
import {
  SocialButton,
  SocialButtonGroup,
} from "@/registry/healing/ui/social-button"

// Block log-in-04 (Figma Log in page type simple-social-logins): cột 360; ô email bắt buộc và nút Continue with email
// (cách 16); Divider OR; bốn nút Google, GitHub, Facebook, Apple (cách 12); các khối cách 24; dòng Sign up cuối.
export function EmailSocialLogin({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const id = React.useId()
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Gửi link hoặc mã đăng nhập tới email ở đây.
    event.preventDefault()
  }
  return (
    <div
      className={cn("flex w-full max-w-[360px] flex-col gap-5xl", className)}
      {...props}
    >
      <LoginHeader
        title="Log in to your account"
        description="Welcome back! Please enter your details."
      />
      <div className="flex flex-col gap-4xl">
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
        <Separator>OR</Separator>
        <SocialButtonGroup size="lg">
          <SocialButton social="google" theme="color" size="lg">
            Continue with Google
          </SocialButton>
          <SocialButton social="github" theme="color" size="lg">
            Continue with GitHub
          </SocialButton>
          <SocialButton social="facebook" theme="color" size="lg">
            Continue with Facebook
          </SocialButton>
          <SocialButton social="apple" theme="color" size="lg">
            Continue with Apple
          </SocialButton>
        </SocialButtonGroup>
      </div>
      <SignUpPrompt />
    </div>
  )
}
