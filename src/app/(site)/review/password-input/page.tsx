"use client"

import { PasswordStrength, type PasswordStrengthLevel } from "@/registry/healing/ui/password-input"

import spec from "../../../../../scripts/review/password-input.json"

// Hàng mẫu cùng thứ tự với khung tạm trong Figma: cả hai đọc scripts/review/password-input.json. Chữ tiếng Anh như Figma.
const LEVELS = ["Not set", "Weak", "Fair", "Good", "Strong"] as const
const RULES = ["At least 8 characters", "One uppercase letter", "One number", "One special character"]

export default function PasswordInputReview() {
  return (
    <div className="flex flex-col items-start gap-xl p-xl">
      {spec.rows.map((r) => (
        <div key={r.id} id={r.id} data-review-row className="inline-flex w-fit items-start gap-4xl bg-primary p-4xl">
          {r.variants.map((v) => (
            <PasswordStrength
              key={v.strength}
              className="w-80"
              strength={v.strength as PasswordStrengthLevel}
              label="Password strength:"
              levelText={LEVELS}
              rules={RULES.map((label, i) => ({ label, met: i < v.strength }))}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
