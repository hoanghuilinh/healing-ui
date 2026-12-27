"use client"

import * as React from "react"
import MegaphoneIcon from "@healing-icons/react/outline/megaphone"

import {
  CHANNEL_NAMES,
  COUNTRIES,
  DEVICES,
  FIRST_DAY,
  NO_FILTERS,
  TRAFFIC_FIELDS,
  type TrafficFilters,
} from "@/registry/healing/blocks/dashboard-02/components/traffic"
import {
  lastDays,
  sameRange,
  TODAY,
} from "@/registry/healing/blocks/filter-bar-01/components/date-ranges"
import { FilterDrawer } from "@/registry/healing/blocks/filter-bar-01/components/filter-drawer"
import { filterShortcuts } from "@/registry/healing/blocks/filter-bar-01/components/filter-shortcuts"
import { MultiSelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/multi-select-filter"
import { SearchToggle } from "@/registry/healing/blocks/filter-bar-01/components/search-toggle"
import { SelectFilter } from "@/registry/healing/blocks/filter-bar-01/components/select-filter"
import { Button } from "@/registry/healing/ui/button"
import { DatePicker } from "@/registry/healing/ui/date-picker"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Link } from "@/registry/healing/ui/link"

// Thanh lọc của trang Analytics (Figma Filter bar type dropdowns-and-date-picker, cùng bố cục với filter-bar-05): lọc mọi số và biểu đồ
// trên trang. Màn hẹp còn khoảng ngày, ngăn lọc, tìm trang.

const RANGES = [7, 14, 30].map((days) => ({
  label: `Last ${days} days`,
  range: () => lastDays(days),
}))
const range = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
})

/** Tên khoảng ngày: "Last 30 days", "Dec 20 – 25". */
export function rangeName({ from, to = from }: TrafficFilters["dates"]) {
  const preset = RANGES.find((r) => sameRange(r.range(), { from, to }))
  if (preset) return preset.label
  return from && to ? range.formatRange(from, to) : "All time"
}

type AnalyticsToolbarProps = {
  filters: TrafficFilters
  onFiltersChange: (filters: TrafficFilters) => void
  /** Số khách tìm thấy, trình đọc màn hình đọc lại sau mỗi lần lọc. */
  visitors: number
}

export function AnalyticsToolbar({
  filters,
  onFiltersChange,
  visitors,
}: AnalyticsToolbarProps) {
  const statusRef = React.useRef<HTMLParagraphElement>(null)
  const { page, dates, rules } = filters
  const active =
    page !== "" || rules.length > 0 || !sameRange(dates, NO_FILTERS.dates)
  const change = (next: Partial<TrafficFilters>) =>
    onFiltersChange({ ...filters, ...next })
  const clear = () => onFiltersChange(NO_FILTERS)
  const shortcuts = filterShortcuts(rules, (next) => change({ rules: next }), [
    "channel",
    "device",
    "country",
  ])

  return (
    <div className="@container">
      <div
        role="search"
        aria-label="Traffic"
        className="flex flex-wrap items-end gap-xl"
      >
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Channel</FieldLabel>
          <SelectFilter
            icon={<MegaphoneIcon />}
            options={CHANNEL_NAMES}
            placeholder="All channels"
            {...shortcuts.of("channel")}
          />
        </Field>
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Device</FieldLabel>
          <SelectFilter
            options={DEVICES}
            placeholder="All devices"
            {...shortcuts.of("device")}
          />
        </Field>
        <Field className="w-40 max-tablet:hidden">
          <FieldLabel>Country</FieldLabel>
          <MultiSelectFilter
            options={COUNTRIES}
            placeholder="All countries"
            searchPlaceholder="Search countries"
            {...shortcuts.of("country")}
          />
        </Field>
        <Button
          size="sm"
          hierarchy="secondary"
          disabled={!active}
          focusableWhenDisabled
          onClick={clear}
          className="max-tablet:hidden"
        >
          Clear
        </Button>
        {/* Khung chứa thanh hẹp hơn 1100 px thì cả cụm xuống hàng riêng, mở ô tìm không làm xô hàng. */}
        <div className="flex w-full flex-wrap items-center gap-xl @[1100px]:w-auto @[1100px]:min-w-0 @[1100px]:flex-1 @[1100px]:flex-nowrap @[1100px]:justify-end">
          <DatePicker
            mode="range"
            presentation="auto"
            size="sm"
            today={TODAY}
            presets={RANGES}
            showPresetName
            isDateDisabled={(date) => date < FIRST_DAY || date > TODAY}
            value={dates}
            onValueChange={(next) => change({ dates: next })}
            className="me-auto @[1100px]:me-0"
          />
          <FilterDrawer
            fields={TRAFFIC_FIELDS}
            description="Show visitors that match every filter."
            {...shortcuts.rest}
            className="max-tablet:hidden"
          />
          <FilterDrawer
            compact
            fields={TRAFFIC_FIELDS}
            description="Show visitors that match every filter."
            rules={rules}
            onRulesChange={(next) => change({ rules: next })}
            className="tablet:hidden"
          />
          <SearchToggle
            label="Search pages"
            value={page}
            onValueChange={(next) => change({ page: next })}
            className="max-tablet:order-1 tablet:w-60 tablet:min-w-0"
          />
        </div>
        {/* Từ 768 px đã có nút Clear: dòng này chỉ còn cho trình đọc màn hình. */}
        <div
          className={
            active
              ? "flex w-full items-center gap-xl tablet:sr-only"
              : "sr-only"
          }
        >
          <p
            ref={statusRef}
            role="status"
            tabIndex={-1}
            className="text-sm text-tertiary outline-none"
          >
            {visitors.toLocaleString("en-US")}{" "}
            {visitors === 1 ? "visitor" : "visitors"}
          </p>
          {active ? (
            <Link
              size="sm"
              hierarchy="gray"
              onClick={() => {
                clear()
                // Link vừa bấm biến mất: giữ focus ở dòng kết quả.
                statusRef.current?.focus()
              }}
              className="tablet:hidden"
            >
              Clear filters
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  )
}
