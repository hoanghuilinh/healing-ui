"use client"

import * as React from "react"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { LabelsProvider } from "@/registry/healing/lib/labels"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/healing/ui/breadcrumb"
import { Button } from "@/registry/healing/ui/button"
import { Calendar } from "@/registry/healing/ui/calendar"
import { DirectionProvider } from "@/registry/healing/ui/direction"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Progress } from "@/registry/healing/ui/progress"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/healing/ui/segmented-control"
import { Switch } from "@/registry/healing/ui/switch"

// labels: chữ có sẵn trong component, chỉ những chữ khung này dùng tới. text: chữ của ứng dụng.
const LANGUAGES = {
  ar: {
    name: "العربية",
    locale: "ar-EG",
    direction: "rtl",
    weekStartsOn: 6,
    labels: {
      breadcrumb: { nav: "مسار التنقل" },
      calendar: {
        previous: "الشهر السابق",
        next: "الشهر التالي",
        month: "الشهر",
        year: "السنة",
        selected: (date: string) => `${date}، محدد`,
      },
    },
    text: {
      home: "الرئيسية",
      account: "الحساب",
      settings: "الإعدادات",
      phone: "رقم الهاتف",
      code: "+20",
      number: "100 123 4567",
      notifications: "الإشعارات",
      upload: "تقدم الرفع",
      cancel: "إلغاء",
      next: "متابعة",
    },
  },
  he: {
    name: "עברית",
    locale: "he-IL",
    direction: "rtl",
    weekStartsOn: 0,
    labels: {
      breadcrumb: { nav: "פירורי לחם" },
      calendar: {
        previous: "החודש הקודם",
        next: "החודש הבא",
        month: "חודש",
        year: "שנה",
        selected: (date: string) => `${date}, נבחר`,
      },
    },
    text: {
      home: "בית",
      account: "חשבון",
      settings: "הגדרות",
      phone: "מספר טלפון",
      code: "+972",
      number: "50 123 4567",
      notifications: "התראות",
      upload: "התקדמות העלאה",
      cancel: "ביטול",
      next: "המשך",
    },
  },
  en: {
    name: "English",
    locale: "en-US",
    direction: "ltr",
    weekStartsOn: 0,
    labels: undefined,
    text: {
      home: "Home",
      account: "Account",
      settings: "Settings",
      phone: "Phone number",
      code: "+1",
      number: "555 012 3456",
      notifications: "Notifications",
      upload: "Upload progress",
      cancel: "Cancel",
      next: "Continue",
    },
  },
} as const
type Language = keyof typeof LANGUAGES

const TODAY = new Date(2026, 11, 27)

/** Cùng một giao diện ở ba ngôn ngữ: chiều đọc, chữ số và ngày đầu tuần đổi theo, số điện thoại giữ thứ tự. */
export function RtlDemo() {
  const [language, setLanguage] = React.useState<Language>("ar")
  const [date, setDate] = React.useState<Date | undefined>(TODAY)
  const { locale, direction, weekStartsOn, labels, text } = LANGUAGES[language]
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
      <DirectionProvider direction={direction}>
        <LabelsProvider locale={locale} labels={labels}>
          <div
            lang={language}
            dir={direction}
            data-slot="rtl-demo"
            className="@container flex flex-col gap-3xl rounded-xl border border-secondary p-2xl tablet:p-4xl"
          >
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#try">{text.home}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#try">{text.account}</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{text.settings}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex flex-col gap-4xl @2xl:flex-row">
              <Calendar
                size="sm"
                today={TODAY}
                weekStartsOn={weekStartsOn}
                selected={date}
                onSelect={setDate}
              />
              <div className="flex min-w-0 flex-1 flex-col gap-3xl @max-2xl:print:basis-auto">
                <Field>
                  <FieldLabel>{text.phone}</FieldLabel>
                  {/* Số điện thoại đọc từ trái sang phải ở mọi ngôn ngữ, mã nước đứng trước. */}
                  <InputGroup dir="ltr">
                    <InputGroupAddon variant="segment">
                      {text.code}
                    </InputGroupAddon>
                    <InputGroupInput
                      type="tel"
                      defaultValue={text.number}
                      key={language}
                    />
                  </InputGroup>
                </Field>
                <Field orientation="horizontal">
                  <FieldLabel>{text.notifications}</FieldLabel>
                  <Switch defaultChecked />
                </Field>
                <Progress
                  value={72}
                  size="md"
                  label={text.upload}
                  labelPosition="top"
                />
                <div className="mt-auto flex flex-wrap justify-end gap-lg">
                  <Button hierarchy="secondary">{text.cancel}</Button>
                  <Button
                    iconTrailing={
                      <ArrowRightIcon className="rtl:-scale-x-100" />
                    }
                  >
                    {text.next}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </LabelsProvider>
      </DirectionProvider>
    </div>
  )
}
