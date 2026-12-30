import { MEMBERS } from "@/registry/healing/blocks/data-table-01/components/members"
import type { FilterField } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"

// Khách hàng mẫu và các trường lọc. Thay bằng dữ liệu thật: giữ kiểu Company, hoặc đổi các cột trong companies-table.tsx.

export type CompanyStatus = "Active" | "Trial" | "Paused"
export type CompanyPlan = "Starter" | "Business" | "Enterprise"

export type Company = {
  id: string
  name: string
  domain: string
  status: CompanyStatus
  plan: CompanyPlan
  /** Ngày bắt đầu dùng. */
  since: Date
  users: number
  /** Năm người dùng đầu, để hiện avatar. */
  people: readonly string[]
  /** Số chỗ trong gói. */
  seats: number
  /** Phần trăm số chỗ đang dùng. */
  usage: number
}

const STATUSES: readonly CompanyStatus[] = ["Active", "Trial", "Paused"]
const PLANS: readonly CompanyPlan[] = ["Starter", "Business", "Enterprise"]
const SEATS: Record<CompanyPlan, number> = {
  Starter: 10,
  Business: 25,
  Enterprise: 100,
}

/** Các trường của Filter menu, Filter drawer. */
export const COMPANY_FIELDS: readonly FilterField[] = [
  { id: "status", label: "Status", type: "options", options: STATUSES },
  { id: "plan", label: "Plan", type: "options", options: PLANS },
  { id: "usage", label: "License use (%)", type: "number" },
]

const NAMES = `Warpspeed, Stack3d Lab, Magnolia, Wildcrafted, Sisyphus, Catalog,
Powersurge, Odeaolabs, Leapyear, Kintsugi, PictelAI, Watchtower, Solaris Energy,
Shutterframe, Renaissance, ImgCompress, Ikigai Labs, Ephemeral, EasyTax,
Convergence, ContrastAI, Codecraft, Clandestine, Railspeed, Quixotic, QuartzAI,
Peregrin, Norse Star, Layers, Goodwell, GlobalBank, Eightball, Capsule,
3Portals`.split(/,\s+/)

const USAGE = [70, 60, 30, 80, 20, 10, 40]

/** 34 công ty, mới nhất trước. Gói, mức dùng lặp theo các chu kỳ lệch nhau nên trang nào cũng có đủ loại. */
export const COMPANIES: readonly Company[] = NAMES.map((name, i) => {
  const plan = PLANS[(i + 1) % PLANS.length]!
  const seats = SEATS[plan]
  const users = Math.round((seats * USAGE[i % USAGE.length]!) / 100)
  return {
    id: `c${i + 1}`,
    name,
    domain: `${name.toLowerCase().replace(/\s/g, "")}.example`,
    status: i % 8 === 6 ? "Paused" : i === 1 || i === 4 ? "Trial" : "Active",
    plan,
    since: new Date(2026, 0, 6 - i * 13),
    users,
    people: Array.from(
      { length: Math.min(users, 5) },
      (_, n) => MEMBERS[(i * 5 + n) % MEMBERS.length]!.name
    ),
    seats,
    usage: Math.round((users / seats) * 100),
  }
})
