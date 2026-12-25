// Hoá đơn mẫu, mới nhất trước. Thay bằng dữ liệu thật; phân trang ở máy chủ thì RecentInvoices nhận từng trang.

export type InvoiceStatus = "Paid" | "Refunded" | "Cancelled"

export type Invoice = {
  id: number
  date: Date
  status: InvoiceStatus
  name: string
  email: string
  amount: number
}

const SAMPLES: [
  name: string,
  daysAgo: number,
  status: InvoiceStatus,
  amount: number,
][] = [
  ["Phoenix Baker", 0, "Paid", 1240],
  ["Lana Steiner", 0, "Paid", 320.5],
  ["Demi Wilkinson", 1, "Paid", 89.99],
  ["Candice Wu", 1, "Paid", 2410],
  ["Natali Craig", 1, "Refunded", 45],
  ["Drew Cano", 2, "Paid", 760.25],
  ["Orlando Diggs", 2, "Cancelled", 129],
  ["Andi Lane", 3, "Paid", 310.4],
  ["Kate Morrison", 3, "Paid", 58.1],
  ["Koray Okumus", 4, "Paid", 990],
]

/** 100 hoá đơn: mười dòng mẫu lặp lại, số và ngày lùi dần. */
export const INVOICES: readonly Invoice[] = Array.from(
  { length: 100 },
  (_, i) => {
    const [name, daysAgo, status, amount] = SAMPLES[i % SAMPLES.length]!
    return {
      id: 3066 - i,
      date: new Date(2026, 0, 6 - daysAgo - 5 * Math.floor(i / SAMPLES.length)),
      status,
      name,
      email: `${name.split(" ")[0]!.toLowerCase()}@example.com`,
      amount,
    }
  }
)
