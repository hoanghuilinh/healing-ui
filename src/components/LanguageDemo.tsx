"use client"

import * as React from "react"

import { LabelsProvider } from "@/registry/healing/lib/labels"
import { LABELS_JA } from "@/registry/healing/lib/labels-ja"
import { LABELS_VI } from "@/registry/healing/lib/labels-vi"
import { Calendar } from "@/registry/healing/ui/calendar"
import { DateInput } from "@/registry/healing/ui/date-input"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import { NumberInput } from "@/registry/healing/ui/number-input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/healing/ui/pagination"
import { PasswordStrength } from "@/registry/healing/ui/password-input"
import { Rating } from "@/registry/healing/ui/rating"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"

// text: chữ của ứng dụng, tự dịch theo cách của ứng dụng. Mọi chữ khác bên dưới nằm trong component.
const LANGUAGES = {
  en: {
    name: "English",
    locale: "en-US",
    labels: undefined,
    text: { price: "Price", date: "Delivery date" },
  },
  vi: {
    name: "Tiếng Việt",
    locale: "vi-VN",
    labels: LABELS_VI,
    text: { price: "Giá", date: "Ngày giao" },
  },
  ja: {
    name: "日本語",
    locale: "ja-JP",
    labels: LABELS_JA,
    text: { price: "価格", date: "配達日" },
  },
} as const
type Language = keyof typeof LANGUAGES

const TODAY = new Date(2026, 11, 23)

/** Đổi ngôn ngữ cho mọi component trong khung bằng một LabelsProvider. */
export function LanguageDemo() {
  const [language, setLanguage] = React.useState<Language>("vi")
  const [date, setDate] = React.useState<Date | undefined>(TODAY)
  const [month, setMonth] = React.useState(TODAY)
  const [page, setPage] = React.useState(2)
  const { locale, labels, text } = LANGUAGES[language]
  return (
    <div className="flex flex-col gap-xl">
      <SegmentedControl
        size="sm"
        aria-label="Ngôn ngữ của khung bên dưới"
        value={language}
        onValueChange={(value) => setLanguage(value as Language)}
      >
        {Object.entries(LANGUAGES).map(([value, { name }]) => (
          <SegmentedControlItem key={value} value={value} lang={value}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <LabelsProvider locale={locale} labels={labels}>
        <div
          lang={language}
          data-slot="language-demo"
          className="@container rounded-xl border border-secondary p-2xl tablet:p-4xl"
        >
          <div className="flex flex-col gap-4xl @2xl:flex-row">
            <Calendar
              size="sm"
              today={TODAY}
              selected={date}
              onSelect={setDate}
              month={month}
              onMonthChange={setMonth}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-3xl @max-2xl:print:basis-auto">
              <div className="grid gap-3xl @4xl:grid-cols-2">
                <Field>
                  <FieldLabel>{text.date}</FieldLabel>
                  {/* Gõ xong ngày thì lịch bên cạnh sang tháng đó. */}
                  <DateInput
                    size="md"
                    value={date}
                    onValueChange={(value) => {
                      setDate(value)
                      if (value) setMonth(value)
                    }}
                  />
                </Field>
                <Field>
                  <FieldLabel>{text.price}</FieldLabel>
                  <NumberInput defaultValue={1234567.5} step={1000} />
                </Field>
              </div>
              <FileUploadDropzone size="sm" hint="PNG, JPG, PDF" />
              <PasswordStrength strength={2} />
              <Rating value={4.5} count={12480} />
              <Pagination className="justify-between">
                <PaginationPrevious
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                />
                <PaginationContent className="@max-xs:hidden">
                  {[1, 2, 3].map((n) => (
                    <PaginationItem key={n}>
                      <PaginationLink
                        render={<button type="button" />}
                        isActive={n === page}
                        onClick={() => setPage(n)}
                      >
                        {n}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                </PaginationContent>
                <PaginationNext
                  disabled={page === 3}
                  onClick={() => setPage(page + 1)}
                />
              </Pagination>
            </div>
          </div>
        </div>
      </LabelsProvider>
    </div>
  )
}
