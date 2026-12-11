"use client"

import { useId, useState, type ReactNode } from "react"

import { cn } from "@/registry/healing/lib/utils"

const BRANDS = [
  "blue",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "cyan",
  "violet",
  "rose",
]
const NEUTRALS = ["neutral", "stone", "taupe", "mist", "olive"]
const THEMES = [
  { value: "", label: "Theo trang" },
  { value: "light", label: "Sáng" },
  { value: "dark", label: "Tối" },
]

const SELECT =
  "h-(--control-height-sm) rounded-md border border-border-control bg-bg-primary px-md text-sm text-text-primary hover:border-border-control-hover"

function Field({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-xs">
      <label htmlFor={id} className="text-xs font-medium text-text-secondary">
        {label}
      </label>
      <select
        id={id}
        className={SELECT}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

const asOptions = (xs: string[]) =>
  xs.map((x) => ({ value: x, label: x[0].toUpperCase() + x.slice(1) }))

/** Khung đổi brand, neutral, sáng tối cho phần nội dung bên trong (giống đặt mode trên frame trong Figma). */
export function ThemeScope({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const [brand, setBrand] = useState("blue")
  const [neutral, setNeutral] = useState("neutral")
  const [theme, setTheme] = useState("")
  return (
    <div className={cn("flex flex-col gap-3xl", className)}>
      <div className="flex flex-wrap gap-xl">
        <Field
          label="Brand"
          value={brand}
          options={asOptions(BRANDS)}
          onChange={setBrand}
        />
        <Field
          label="Neutral"
          value={neutral}
          options={asOptions(NEUTRALS)}
          onChange={setNeutral}
        />
        <Field
          label="Chế độ"
          value={theme}
          options={THEMES}
          onChange={setTheme}
        />
      </div>
      <div
        data-brand={brand}
        data-neutral={neutral}
        data-theme={theme || undefined}
        className="rounded-xl bg-bg-primary p-3xl text-text-primary"
      >
        {children}
      </div>
    </div>
  )
}
