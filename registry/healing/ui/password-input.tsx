"use client"

import * as React from "react"
import CheckIcon from "@healing-icons/react/outline/check"
import EyeIcon from "@healing-icons/react/outline/eye"
import EyeSlashIcon from "@healing-icons/react/outline/eye-slash"
import XmarkIcon from "@healing-icons/react/outline/xmark"

import { useFormReset } from "@/registry/healing/lib/form-reset"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  type InputGroupInputProps,
  type InputGroupSize,
} from "@/registry/healing/ui/input-group"

// Figma: Password strength (17018:7826). Bảng ánh xạ: docs/mapping/password-input.md.
// Ô mật khẩu là Input group có nút mắt (aria-pressed); thước đo độ mạnh đặt dưới ô, nối vào ô bằng aria-describedby.

const LABELS = {
  toggle: "Show password",
  strength: "Password strength:",
  /** Chữ cho từng mức 0 đến 4. */
  levels: ["Not set", "Weak", "Fair", "Good", "Strong"] as readonly [string, string, string, string, string],
  met: "met",
  notMet: "not met",
  /** Bốn điều kiện của getPasswordRules. */
  length: "At least 8 characters",
  uppercase: "One uppercase letter",
  number: "One number",
  special: "One special character",
}

type PasswordInputProps = Omit<InputGroupInputProps, "type"> & {
  /** xs · sm · md (mặc định) · lg như Input. */
  size?: InputGroupSize
  /** Icon đầu ô (ví dụ khoá). */
  icon?: React.ReactNode
  /** Tên nút mắt (giữ nguyên khi bật tắt, trạng thái đọc qua aria-pressed). Mặc định "Show password". */
  toggleLabel?: string
  /** Hiện mật khẩu (điều khiển từ ngoài). */
  visible?: boolean
  onVisibleChange?: (visible: boolean) => void
  /** class của khung InputGroup. */
  groupClassName?: string
}

/**
 * Ô mật khẩu có nút mắt hiện, ẩn chữ. Không chặn dán (WCAG 3.3.8). autoComplete mặc định "current-password";
 * ô tạo mật khẩu mới dùng "new-password" và đặt PasswordStrength bên dưới.
 */
function PasswordInput({
  size = "md",
  icon,
  toggleLabel,
  visible: visibleProp,
  onVisibleChange,
  groupClassName,
  autoComplete = "current-password",
  disabled,
  ref,
  ...props
}: PasswordInputProps) {
  const labels = useLabels("password-input", LABELS)
  const [visibleState, setVisibleState] = React.useState(false)
  const visible = visibleProp ?? visibleState
  const toggle = () => {
    setVisibleState(!visible)
    onVisibleChange?.(!visible)
  }
  // Form nhập lại để người khác điền: mật khẩu gõ sau đó không hiện chữ.
  const input = useFormReset(ref, () => {
    if (visible) toggle()
  })
  return (
    <InputGroup
      data-slot="password-input"
      size={size}
      disabled={disabled}
      // Khi hiện chữ, ô thành type text: vẫn ẩn icon lỗi để chừa chỗ nút mắt.
      className={cn("[&>[data-slot=input-group-error-icon]]:hidden!", groupClassName)}
    >
      {icon && <InputGroupAddon>{icon}</InputGroupAddon>}
      <InputGroupInput
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        spellCheck={false}
        autoCapitalize="off"
        {...props}
        ref={input}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          icon={visible ? <EyeSlashIcon /> : <EyeIcon />}
          accessibleLabel={toggleLabel ?? labels.toggle}
          aria-pressed={visible}
          onClick={toggle}
          // Con mắt đậm hơn icon của nút thường một bậc (Figma: fg-tertiary).
          className="[&_[data-slot=button-icon]]:text-fg-tertiary hover:[&_[data-slot=button-icon]]:text-fg-tertiary-hover active:[&_[data-slot=button-icon]]:text-fg-tertiary-hover"
        />
      </InputGroupAddon>
    </InputGroup>
  )
}

type PasswordRuleName = "length" | "uppercase" | "number" | "special"

type PasswordRule = {
  /** Điều kiện có sẵn của getPasswordRules: chữ lấy theo LabelsProvider. Điều kiện tự viết thì bỏ trống. */
  name?: PasswordRuleName
  /** Chữ của điều kiện, ví dụ "At least 8 characters". */
  label: React.ReactNode
  /** Đạt hay chưa. */
  met: boolean
}

type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4

const LEVEL_COLOR = ["", "bg-error-solid", "bg-warning-solid", "bg-success-solid", "bg-success-solid"] as const

/** Bốn điều kiện mặc định như Figma: 8 ký tự, chữ hoa, số, ký tự đặc biệt. */
function getPasswordRules(value: string): PasswordRule[] {
  return [
    { name: "length", label: LABELS.length, met: value.length >= 8 },
    { name: "uppercase", label: LABELS.uppercase, met: /\p{Lu}/u.test(value) },
    { name: "number", label: LABELS.number, met: /\d/.test(value) },
    { name: "special", label: LABELS.special, met: /[^\p{L}\d\s]/u.test(value) },
  ]
}

/** Mức 0 đến 4 theo số điều kiện đạt (chuỗi rỗng là 0). Thay bằng thư viện đo riêng (zxcvbn...) khi cần. */
function getPasswordStrength(value: string, rules: PasswordRule[] = getPasswordRules(value)): PasswordStrengthLevel {
  if (!value) return 0
  return Math.max(1, rules.filter((r) => r.met).length) as PasswordStrengthLevel
}

type PasswordStrengthProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Mức 0 (chưa nhập) đến 4 (mạnh): số vạch sáng. */
  strength: PasswordStrengthLevel
  /** Danh sách điều kiện; bỏ trống thì không hiện (Figma showChecklist). */
  rules?: PasswordRule[]
  /** Chữ trước mức độ. Mặc định "Password strength:". */
  label?: React.ReactNode
  /** Chữ cho từng mức 0 đến 4. Mặc định Not entered, Weak, Fair, Good, Strong. */
  levelText?: readonly [React.ReactNode, React.ReactNode, React.ReactNode, React.ReactNode, React.ReactNode]
  /** Chữ đọc thêm cho máy đọc sau mỗi điều kiện. Mặc định "met", "not met". */
  metText?: string
  notMetText?: string
}

/**
 * Thước đo độ mạnh mật khẩu đặt dưới PasswordInput: 4 vạch, chữ mức độ, danh sách điều kiện. Gắn id vào
 * aria-describedby của ô. Mức độ báo qua aria-live polite sau khi ngừng gõ khoảng 1 giây.
 */
function PasswordStrength({
  className,
  strength,
  rules,
  label: labelProp,
  levelText: levelTextProp,
  metText,
  notMetText,
  ...props
}: PasswordStrengthProps) {
  const labels = useLabels("password-input", LABELS)
  const label = labelProp ?? labels.strength
  const levelText = levelTextProp ?? labels.levels
  // Chữ cho vùng aria-live cập nhật chậm để không đọc mỗi lần gõ.
  const [announced, setAnnounced] = React.useState(strength)
  React.useEffect(() => {
    const t = window.setTimeout(() => setAnnounced(strength), 1000)
    return () => window.clearTimeout(t)
  }, [strength])

  return (
    <div data-slot="password-strength" data-strength={strength} className={cn("flex flex-col gap-md", className)} {...props}>
      <div aria-hidden="true" className="flex gap-xs">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full bg-quaternary transition-colors duration-200 motion-reduce:transition-none forced-track",
              i <= strength && cn(LEVEL_COLOR[strength], "forced-colors:bg-[Highlight]")
            )}
          />
        ))}
      </div>
      <p className="flex gap-xs text-sm text-tertiary">
        <span>{asWritten(label)}</span>
        <span className="font-semibold text-secondary">{levelText[strength]}</span>
      </p>
      <span className="sr-only" aria-live="polite">
        {announced > 0 ? <>{label} {levelText[announced]}</> : null}
      </span>
      {rules && rules.length > 0 && (
        <ul className="flex flex-col gap-xs text-sm">
          {rules.map((rule, i) => (
            <li key={i} data-met={rule.met || undefined} className="flex items-center gap-sm text-tertiary data-met:text-secondary">
              {rule.met ? (
                <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-fg-success-primary" />
              ) : (
                <XmarkIcon aria-hidden="true" className="size-4 shrink-0 text-fg-quaternary" />
              )}
              <span>
                {rule.name && rule.label === LABELS[rule.name] ? labels[rule.name] : rule.label}
                <span className="sr-only">, {rule.met ? (metText ?? labels.met) : (notMetText ?? labels.notMet)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { PasswordInput, PasswordStrength, getPasswordRules, getPasswordStrength }
export type { PasswordInputProps, PasswordRule, PasswordRuleName, PasswordStrengthLevel, PasswordStrengthProps }
