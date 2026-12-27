"use client"

import * as React from "react"

import { withLocaleDigits } from "@/registry/healing/lib/digits"

// Chữ có sẵn trong component: tên nút chỉ có icon, câu cho trình đọc màn hình, trạng thái trống.
// Mặc định là tiếng Anh, viết ngay đầu mỗi component. Đổi ngôn ngữ cho cả ứng dụng ở một nơi (app/layout.tsx):
//   <LabelsProvider locale="vi-VN" labels={LABELS_VI}>{children}</LabelsProvider>
// Thứ tự ưu tiên: prop của component, rồi LabelsProvider gần nhất, rồi tiếng Anh trong component.

/** Bộ chữ: khoá ngoài là tên component trong registry ("date-picker"), khoá trong là tên chữ (hoặc hàm ghép chữ). */
type LabelPack = Readonly<Record<string, Readonly<Record<string, unknown>>>>

type LabelsContextValue = { locale?: string; labels?: LabelPack }

const LabelsContext = React.createContext<LabelsContextValue>({})

type LabelsProviderProps = {
  /** Cách viết số, ngày, giờ của mọi component, ví dụ "vi-VN". Mặc định "en-US". */
  locale?: string
  /** LABELS_VI, LABELS_JA hoặc bộ tự viết. Thiếu chữ nào thì lấy ở LabelsProvider bên ngoài, rồi tiếng Anh. */
  labels?: LabelPack
  children?: React.ReactNode
}

/** Đặt ngôn ngữ cho mọi component bên trong. Lồng nhau được: bên trong chỉ cần ghi chữ muốn đổi. */
function LabelsProvider({ locale, labels, children }: LabelsProviderProps) {
  const outer = React.useContext(LabelsContext)
  const value = React.useMemo(() => {
    const merged: Record<string, Readonly<Record<string, unknown>>> = {
      ...outer.labels,
    }
    for (const [component, own] of Object.entries(labels ?? {}))
      merged[component] = { ...merged[component], ...own }
    return { locale: locale ?? outer.locale, labels: merged }
  }, [outer, locale, labels])
  return (
    <LabelsContext.Provider value={value}>{children}</LabelsContext.Provider>
  )
}

/**
 * Chữ có sẵn của một component. defaults: chữ tiếng Anh khai báo trong component; own: prop labels của nó (nếu có).
 * Tên component trùng tên file, để bộ chữ tìm được.
 */
function useLabels<T extends object>(
  component: string,
  defaults: T,
  own?: Partial<T>
): T {
  const shared = React.useContext(LabelsContext).labels?.[component]
  return React.useMemo(
    () => ({ ...defaults, ...shared, ...own }) as T,
    [defaults, shared, own]
  )
}

/** Ngôn ngữ để viết số, ngày, giờ: prop locale, rồi LabelsProvider, rồi "en-US" (cố định, để server và trình duyệt viết giống nhau). */
function useLocale(own?: string): string {
  const shared = React.useContext(LabelsContext).locale
  return own ?? shared ?? "en-US"
}

type LabelTextProps = {
  component: string
  name: string
  /** Giá trị ghép vào chữ, khi chữ trong bộ là hàm, ví dụ tên mục bị gỡ. */
  args?: readonly (string | number)[]
  /** Chữ tiếng Anh mặc định. */
  children: string
}

/** Một chữ có sẵn trong component chạy ở Server Component, nơi không gọi được useLabels. */
function LabelText({ component, name, args = [], children }: LabelTextProps) {
  const shared = React.useContext(LabelsContext).labels?.[component]?.[name]
  if (typeof shared === "function")
    return (shared as (...values: (string | number)[]) => string)(...args)
  return typeof shared === "string" ? shared : children
}

/** Số của một component chạy ở Server Component, nơi không gọi được useLocale: 99+ thành ٩٩+ khi LabelsProvider đặt "ar-EG". */
function LabelDigits({ children }: { children: string | number }) {
  return withLocaleDigits(String(children), useLocale())
}

export { LabelDigits, LabelsProvider, LabelText, useLabels, useLocale }
export type { LabelPack, LabelsProviderProps, LabelTextProps }
