import type { ChartConfig } from "@/registry/healing/ui/chart-base"

// Doanh thu mẫu theo kênh bán (đô la), ngày cuối là 06/01/2026. Thay bằng số liệu thật: mỗi dòng một tháng hoặc một ngày.

export const REVENUE_SERIES = {
  online: { label: "Online store" },
  retail: { label: "Retail" },
  wholesale: { label: "Wholesale" },
} satisfies ChartConfig

type Row = [date: string, online: number, retail: number, wholesale: number]

const MONTHS: Row[] = [
  ["Jan", 15698, 12700, 6518],
  ["Feb", 14971, 11423, 7333],
  ["Mar", 18045, 11918, 6953],
  ["Apr", 18849, 11451, 8148],
  ["May", 18876, 9843, 7713],
  ["Jun", 16997, 9376, 8746],
  ["Jul", 18958, 10766, 8420],
  ["Aug", 15769, 10929, 9234],
  ["Sep", 14357, 12722, 9017],
  ["Oct", 15411, 13433, 9778],
  ["Nov", 16046, 17493, 9506],
  ["Dec", 17594, 20294, 10322],
]

const DAYS: Row[] = [
  ["Dec 8", 664, 573, 542],
  ["Dec 9", 650, 543, 505],
  ["Dec 10", 589, 550, 418],
  ["Dec 11", 483, 487, 477],
  ["Dec 12", 547, 629, 549],
  ["Dec 13", 661, 847, 145],
  ["Dec 14", 773, 815, 129],
  ["Dec 15", 798, 687, 503],
  ["Dec 16", 700, 598, 532],
  ["Dec 17", 719, 613, 458],
  ["Dec 18", 727, 588, 454],
  ["Dec 19", 795, 687, 512],
  ["Dec 20", 463, 1135, 150],
  ["Dec 21", 519, 911, 140],
  ["Dec 22", 614, 851, 492],
  ["Dec 23", 545, 833, 496],
  ["Dec 24", 362, 580, 231],
  ["Dec 25", 260, 82, 49],
  ["Dec 26", 602, 749, 258],
  ["Dec 27", 483, 1085, 140],
  ["Dec 28", 626, 985, 136],
  ["Dec 29", 629, 619, 524],
  ["Dec 30", 578, 615, 517],
  ["Dec 31", 421, 430, 258],
  ["Jan 1", 390, 175, 55],
  ["Jan 2", 630, 677, 439],
  ["Jan 3", 479, 894, 151],
  ["Jan 4", 535, 883, 127],
  ["Jan 5", 567, 595, 486],
  ["Jan 6", 671, 594, 547],
]

const toRows = (rows: Row[]) =>
  rows.map(([date, online, retail, wholesale]) => ({
    date,
    online,
    retail,
    wholesale,
  }))

export const REVENUE_BY_MONTH = toRows(MONTHS)
export const REVENUE_BY_DAY = toRows(DAYS)

/** Tổng của kỳ liền trước: 12 tháng, 30 ngày. */
export const PREVIOUS_YEAR = 404980
export const PREVIOUS_30_DAYS = 43045
