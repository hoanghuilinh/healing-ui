import type { ShadcnMapRow } from "@/lib/shadcn-map"

// Những chỗ trợ lý AI, và người quen shadcn, hay viết sai khi dùng Healing UI. Hiện ở /docs/ai-assistants, /llms.txt và
// trong skill (skills/healing-ui/SKILL.md, sửa xong chạy pnpm mapping:build).
// Cột đầu cố ý là cách viết sai: scripts/lib/check/grep-rules.ts miễn riêng tệp này cho các luật về class và icon.
export const SHADCN_HABITS: readonly ShadcnMapRow[] = [
  [
    '<Button variant="outline">',
    '<Button hierarchy="secondary">',
    'hierarchy là mức nhấn mạnh. Việc xoá, huỷ: thêm tone="danger".',
  ],
  [
    '<Button asChild><Link href="/plans">',
    '<Button render={<Link href="/plans" />}>',
    "Base UI đổi thẻ bằng render.",
  ],
  [
    "<Button><Plus />Thêm</Button>",
    "<Button iconLeading={<PlusIcon />}>Thêm</Button>",
    "Icon đi qua prop để đúng cỡ và khoảng cách.",
  ],
  [
    '<Button size="icon"><Trash /></Button>',
    '<IconButton icon={<TrashIcon />} accessibleLabel="Xoá" />',
    "Nút chỉ có icon là component riêng, luôn phải có tên.",
  ],
  [
    'import { Plus } from "lucide-react"',
    'import PlusIcon from "@healing-icons/react/outline/plus"',
    "Bộ icon của Figma: mỗi icon một dòng import, tên kết thúc bằng Icon.",
  ],
  [
    "bg-primary text-primary-foreground",
    "bg-brand-solid text-on-brand-solid",
    "bg-primary là nền của trang, không phải màu thương hiệu.",
  ],
  [
    "bg-blue-600 text-gray-500",
    "bg-brand-solid text-tertiary",
    "Bảng màu có sẵn của Tailwind đã tắt: class không sinh ra gì.",
  ],
  [
    "dark:bg-zinc-900",
    "bg-primary",
    "Token tự đổi theo giao diện sáng, tối. Không viết dark: cho màu.",
  ],
  ["text-base text-2xl", "text-md text-display-xs", "Tên cỡ chữ của Figma."],
  [
    "md:grid-cols-2 lg:grid-cols-3",
    "tablet:grid-cols-2 desktop:grid-cols-3",
    "Chỉ có hai mốc: 768 và 1024 px. Dưới mốc thì max-tablet:, max-desktop:.",
  ],
]
