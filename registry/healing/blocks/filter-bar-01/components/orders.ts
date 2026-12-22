import {
  matchesRules,
  type FilterField,
  type FilterRule,
} from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"
import type { DateRange } from "@/registry/healing/ui/calendar"

// Đơn hàng mẫu cho các block filter-bar và phép lọc của chúng. Thay bằng dữ liệu thật: giữ kiểu Order, hoặc đổi findOrders thành lời gọi
// máy chủ.

export type OrderStatus = "Paid" | "Pending" | "Refunded" | "Cancelled"

export type Order = {
  id: string
  date: Date
  customer: string
  status: OrderStatus
  channel: string
  country: string
  total: number
}

/** Ngày "hôm nay" của dữ liệu mẫu. */
export const TODAY = new Date(2026, 0, 6)

/** n ngày gần nhất, tính cả hôm nay. */
export function lastDays(days: number): DateRange {
  return { from: new Date(2026, 0, 6 - (days - 1)), to: TODAY }
}

export function sameRange(a: DateRange, b: DateRange) {
  return (
    a.from?.getTime() === b.from?.getTime() &&
    a.to?.getTime() === b.to?.getTime()
  )
}

export const STATUSES: readonly OrderStatus[] = [
  "Paid",
  "Pending",
  "Refunded",
  "Cancelled",
]
export const CHANNELS = ["Online store", "Retail", "Wholesale"]
export const COUNTRIES = [
  "Australia",
  "Canada",
  "Germany",
  "United Kingdom",
  "United States",
]

/** Các trường của Filter menu, Filter drawer. */
export const ORDER_FIELDS: readonly FilterField[] = [
  { id: "status", label: "Status", type: "options", options: STATUSES },
  { id: "channel", label: "Channel", type: "options", options: CHANNELS },
  { id: "country", label: "Country", type: "options", options: COUNTRIES },
  { id: "customer", label: "Customer", type: "text" },
  { id: "total", label: "Total", type: "number", prefix: "$" },
]

const ORDERS: readonly Order[] = [
  ["8412", 0, "Phoenix Baker", "Paid", "Online store", "Australia", 1240],
  ["8411", 0, "Lana Steiner", "Pending", "Retail", "United States", 320.5],
  ["8410", 1, "Demi Wilkinson", "Paid", "Online store", "Canada", 89.99],
  ["8409", 1, "Candice Wu", "Paid", "Wholesale", "Canada", 2410],
  ["8408", 2, "Natali Craig", "Refunded", "Retail", "United States", 45],
  ["8407", 4, "Drew Cano", "Paid", "Online store", "Australia", 760.25],
  ["8406", 6, "Orlando Diggs", "Cancelled", "Retail", "Germany", 129],
  ["8405", 9, "Andi Lane", "Paid", "Online store", "United Kingdom", 310.4],
  ["8404", 16, "Kate Morrison", "Pending", "Wholesale", "Germany", 1580],
  ["8403", 27, "Koray Okumus", "Paid", "Wholesale", "United Kingdom", 990],
].map(([id, daysAgo, customer, status, channel, country, total]) => ({
  id: id as string,
  date: new Date(2026, 0, 6 - (daysAgo as number)),
  customer: customer as string,
  status: status as OrderStatus,
  channel: channel as string,
  country: country as string,
  total: total as number,
}))

export type OrderQuery = {
  search?: string
  statuses?: readonly string[]
  channels?: readonly string[]
  countries?: readonly string[]
  dates?: DateRange
  rules?: readonly FilterRule[]
}

/** Danh sách trống nghĩa là không lọc theo cột đó. */
export function findOrders({
  search = "",
  statuses = [],
  channels = [],
  countries = [],
  dates = {},
  rules = [],
}: OrderQuery) {
  const text = search.trim().toLowerCase()
  const within = (list: readonly string[], value: string) =>
    list.length === 0 || list.includes(value)
  return ORDERS.filter(
    (order) =>
      `#${order.id} ${order.customer}`.toLowerCase().includes(text) &&
      within(statuses, order.status) &&
      within(channels, order.channel) &&
      within(countries, order.country) &&
      (!dates.from || order.date >= dates.from) &&
      (!dates.from || order.date <= (dates.to ?? dates.from)) &&
      matchesRules(order, rules)
  )
}
