import type { FilterField } from "@/registry/healing/blocks/filter-bar-01/components/filter-rules"

// Thành viên mẫu và các trường lọc. Thay bằng dữ liệu thật: giữ kiểu Member, hoặc đổi các cột trong members-table.tsx.

export type MemberStatus = "Active" | "Invited" | "Suspended"

export type Member = {
  id: string
  name: string
  email: string
  status: MemberStatus
  role: string
  /** Ngày vào nhóm, hoặc ngày gửi lời mời. */
  added: Date
  teams: readonly string[]
}

export const STATUSES: readonly MemberStatus[] = [
  "Active",
  "Invited",
  "Suspended",
]
export const ROLES = ["Admin", "Editor", "Viewer"]
export const TEAMS = [
  "Design",
  "Product",
  "Marketing",
  "Engineering",
  "Support",
  "Finance",
]

/** Các trường của Filter menu, Filter drawer. */
export const MEMBER_FIELDS: readonly FilterField[] = [
  { id: "status", label: "Status", type: "options", options: STATUSES },
  { id: "role", label: "Role", type: "options", options: ROLES },
  { id: "teams", label: "Team", type: "options", options: TEAMS },
]

const NAMES =
  `Phoenix Baker, Lana Steiner, Demi Wilkinson, Candice Wu, Natali Craig, Drew Cano, Orlando Diggs, Andi Lane,
Kate Morrison, Koray Okumus, Alisa Hester, Ava Wright, Zaid Schwartz, Eve Leroy, Lori Bryson, Nikolas Gibbons, Rene Wells,
Mollie Hall, Owen Garcia, Sienna Hewitt, Levi Rocha, Harriet Rojas, Marco Kelly, Rosalee Melvin, Julius Vaughan, Zahir Mays,
Florence Shaw, Amelie Laurent, Lucy Bond, Stefan Sears, Kari Rasmussen, Noah Pierre, Fleur Cook, Ethan Valdez, Vera Kaur,
Rory Huff, Pippa Hart, Sophia Perez, Adem Lane, Rhea Levine, Joshua Wilson, Nala Goins, Billie Wright, Minnie Walsh,
Sarah Page, Mathilde Lewis, Kelly Myers, Rayhan Zua`.split(/,\s+/)

/** Trạng thái, vai trò, nhóm của 48 người lặp theo các chu kỳ lệch nhau nên trang nào cũng có nhiều loại; Admin ở mọi nhóm. */
export const MEMBERS: readonly Member[] = NAMES.map((name, i) => ({
  id: `m${i + 1}`,
  name,
  email: `${name.split(" ")[0]!.toLowerCase()}@example.com`,
  status: i % 16 === 10 ? "Invited" : i % 17 === 5 ? "Suspended" : "Active",
  role: ROLES[i % 7 === 0 ? 0 : i % 3 === 0 ? 2 : 1]!,
  added: new Date(2026, 0, 5 - i * 9),
  teams: TEAMS.filter(
    (_, t) => i % 7 === 0 || (i + t) % 4 === 0 || (i + t * 2) % 5 === 1
  ),
}))
