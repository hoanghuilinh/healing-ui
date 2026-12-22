"use client"

import { useSyncExternalStore } from "react"
import { ArrowRotateAnticlockwiseIcon } from "@healing-icons/react"

import { CodeBlock } from "@/components/DocSection"
import { PackageCommand } from "@/components/PackageCommand"
import { ThemePreview } from "@/components/ThemePreview"
import { Button } from "@/registry/healing/ui/button"
import {
  ColorSwatchGroup,
  ColorSwatchGroupItem,
} from "@/registry/healing/ui/color-swatch-group"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/healing/ui/field"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/healing/ui/select"

// Màu ô là màu nền nút chính của từng brand (--color-brand-solid) và bậc 500 của từng neutral.
const BRANDS = {
  blue: "Blue",
  orange: "Orange",
  amber: "Amber",
  yellow: "Yellow",
  lime: "Lime",
  green: "Green",
  emerald: "Emerald",
  cyan: "Cyan",
  violet: "Violet",
  rose: "Rose",
}
const SOLID: Record<string, string> = {
  blue: "var(--color-blue-600)",
  orange: "var(--color-orange-700)",
  amber: "var(--color-amber-400)",
  yellow: "var(--color-yellow-400)",
  lime: "var(--color-lime-400)",
  green: "var(--color-green-700)",
  emerald: "var(--color-emerald-700)",
  cyan: "var(--color-cyan-700)",
  violet: "var(--color-violet-600)",
  rose: "var(--color-rose-600)",
}
const NEUTRALS = {
  neutral: "Neutral",
  stone: "Stone",
  taupe: "Taupe",
  mist: "Mist",
  olive: "Olive",
}
const RADII = { default: "Default", "ultra-rounded": "Ultra rounded" }
const THEMES = { auto: "Theo máy", light: "Sáng", dark: "Tối" }
const FONTS = {
  inter: "Inter",
  "m-plus-2": "M PLUS 2",
  "geist-mono": "Geist Mono",
  "tasa-orbiter": "TASA Orbiter",
  "mona-sans": "Mona Sans",
  archivo: "Archivo",
  fraunces: "Fraunces",
  onest: "Onest",
  "bricolage-grotesque": "Bricolage Grotesque",
}
const NO_VIETNAMESE = ["tasa-orbiter", "onest"]

const AXES = {
  brand: BRANDS,
  neutral: NEUTRALS,
  radius: RADII,
  font: FONTS,
  theme: THEMES,
}
type Axis = keyof typeof AXES
type Choice = Record<Axis, string>
const DEFAULTS: Choice = {
  brand: "blue",
  neutral: "neutral",
  radius: "default",
  font: "inter",
  theme: "auto",
}
const NAMES = Object.keys(AXES) as Axis[]

// Lựa chọn nằm trong đường link (?brand=violet&radius=ultra-rounded): tải lại hay gửi link vẫn giữ.
const EVENT = "hui:create-change"
function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback)
  window.addEventListener("popstate", callback)
  return () => {
    window.removeEventListener(EVENT, callback)
    window.removeEventListener("popstate", callback)
  }
}

function read(search: string): Choice {
  const params = new URLSearchParams(search)
  const choice = { ...DEFAULTS }
  for (const axis of NAMES) {
    const value = params.get(axis)
    if (value && Object.hasOwn(AXES[axis], value)) choice[axis] = value
  }
  return choice
}

const changed = (choice: Choice) =>
  NAMES.filter((axis) => choice[axis] !== DEFAULTS[axis])

function write(choice: Choice) {
  const query = changed(choice).map((axis) => `${axis}=${choice[axis]}`)
  window.history.replaceState(
    window.history.state,
    "",
    query.length ? `?${query.join("&")}` : window.location.pathname
  )
  window.dispatchEvent(new Event(EVENT))
}

/** Mã app/layout.tsx cho lựa chọn: chỉ ghi trục khác mặc định; font khác Inter kèm phần nạp next/font. */
function layoutCode(choice: Choice) {
  const attrs = changed(choice).map((axis) => ` data-${axis}="${choice[axis]}"`)
  if (choice.font === "geist-mono" || choice.font === "inter") {
    const loader = choice.font === "inter" ? "Inter" : "Geist_Mono"
    return fontLayout([[loader, choice.font]], attrs, choice)
  }
  const fonts: [string, string][] = [
    [
      FONTS[choice.font as keyof typeof FONTS].replaceAll(" ", "_"),
      choice.font,
    ],
  ]
  // Hai bộ này chỉ đổi font tiêu đề, thân bài vẫn là Inter.
  if (choice.font === "fraunces" || choice.font === "bricolage-grotesque")
    fonts.push(["Inter", "inter"])
  return fontLayout(fonts, attrs, choice)
}

function fontLayout(
  fonts: [string, string][],
  attrs: string[],
  choice: Choice
) {
  const name = (slug: string) =>
    slug.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())
  const subsets = NO_VIETNAMESE.includes(choice.font)
    ? '"latin", "latin-ext"'
    : '"latin", "vietnamese"'
  const variables = fonts.map(([, slug]) => `${name(slug)}.variable`)
  const className =
    variables.length > 1
      ? `{\`${variables.map((v) => `\${${v}}`).join(" ")}\`}`
      : `{${variables[0]}}`
  return `import { ${fonts.map(([loader]) => loader).join(", ")} } from "next/font/google"

import "./globals.css"

${fonts.map(([loader, slug]) => `const ${name(slug)} = ${loader}({ subsets: [${slug === "geist-mono" ? '"latin", "latin-ext"' : slug === "inter" ? '"latin", "vietnamese"' : subsets}], variable: "--font-${slug}" })`).join("\n")}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className=${className}${attrs.join("")}>
      <body>{children}</body>
    </html>
  )
}`
}

export function ThemeCreator() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => ""
  )
  const choice = read(search)
  const set = (axis: Axis) => (value: unknown) =>
    write({ ...choice, [axis]: String(value) })

  return (
    <div className="grid gap-5xl desktop:grid-cols-[20rem_minmax(0,1fr)]">
      <section
        aria-label="Tuỳ chọn theme"
        className="flex flex-col gap-3xl desktop:sticky desktop:top-24 desktop:self-start"
      >
        <ColorSwatchGroup
          size="md"
          label="Màu thương hiệu"
          hint={BRANDS[choice.brand as keyof typeof BRANDS]}
          value={choice.brand}
          onValueChange={set("brand")}
        >
          {Object.entries(BRANDS).map(([value, name]) => (
            <ColorSwatchGroupItem
              key={value}
              value={value}
              name={name}
              color={SOLID[value]}
            />
          ))}
        </ColorSwatchGroup>
        <ColorSwatchGroup
          size="md"
          label="Tông xám"
          hint={NEUTRALS[choice.neutral as keyof typeof NEUTRALS]}
          value={choice.neutral}
          onValueChange={set("neutral")}
        >
          {Object.entries(NEUTRALS).map(([value, name]) => (
            <ColorSwatchGroupItem
              key={value}
              value={value}
              name={name}
              color={`var(--color-${value === "neutral" ? "primitive-neutral" : value}-500)`}
            />
          ))}
        </ColorSwatchGroup>
        <Pick
          label="Bo góc"
          options={RADII}
          value={choice.radius}
          onChange={set("radius")}
        />
        <Pick
          label="Sáng tối"
          options={THEMES}
          value={choice.theme}
          onChange={set("theme")}
        />
        <Field>
          <FieldLabel>Font</FieldLabel>
          <Select items={FONTS} value={choice.font} onValueChange={set("font")}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(FONTS).map(([value, name]) => (
                <SelectItem key={value} value={value}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {NO_VIETNAMESE.includes(choice.font) && (
            <FieldDescription>
              Font này chưa có đủ chữ tiếng Việt; chữ thiếu dùng font hệ thống.
            </FieldDescription>
          )}
        </Field>
        <Button
          hierarchy="secondary"
          size="sm"
          iconLeading={<ArrowRotateAnticlockwiseIcon />}
          disabled={changed(choice).length === 0}
          focusableWhenDisabled
          onClick={() => write(DEFAULTS)}
        >
          Về mặc định
        </Button>
      </section>
      <div className="flex min-w-0 flex-col gap-5xl">
        <section
          aria-labelledby="create-preview"
          className="flex flex-col gap-xl"
        >
          <h2 id="create-preview" className="text-xl font-semibold">
            Xem trước
          </h2>
          <div
            data-create-preview
            data-brand={choice.brand}
            data-neutral={choice.neutral}
            data-radius={choice.radius}
            data-font={choice.font}
            data-theme={choice.theme === "auto" ? undefined : choice.theme}
            className="rounded-3xl border border-secondary bg-secondary p-xl font-body text-primary tablet:p-3xl"
          >
            <ThemePreview />
          </div>
        </section>
        <section aria-labelledby="create-code" className="flex flex-col gap-xl">
          <h2 id="create-code" className="text-xl font-semibold">
            Mã
          </h2>
          <p className="max-w-(--paragraph-max-width) text-sm text-tertiary">
            Cài token một lần, rồi đặt thuộc tính lên thẻ html trong
            app/layout.tsx.
          </p>
          <PackageCommand command="shadcn@latest add @healing/tokens" />
          <CodeBlock code={layoutCode(choice)} />
        </section>
      </div>
    </div>
  )
}

function Pick({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: Record<string, string>
  value: string
  onChange: (value: unknown) => void
}) {
  return (
    <div className="flex flex-col gap-sm">
      <p aria-hidden="true" className="text-sm font-medium text-secondary">
        {label}
      </p>
      <SegmentedControl
        aria-label={label}
        size="sm"
        value={value}
        onValueChange={onChange}
      >
        {Object.entries(options).map(([key, name]) => (
          <SegmentedControlItem key={key} value={key}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  )
}
