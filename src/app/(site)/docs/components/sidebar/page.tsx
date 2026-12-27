import Link from "next/link"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  SidebarDemo,
  SidebarDotDemo,
  SidebarRailDemo,
  SidebarSectionsDemo,
  SidebarSlimDemo,
  SidebarSurfaceDemo,
} from "@/components/SidebarDemos"
import { docMetadata } from "@/lib/page-metadata"
import { SIDEBAR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/sidebar")

const PROVIDER_PROPS = [
  ["defaultOpen", "mở rộng lúc đầu (không điều khiển)", "true"],
  ["open, onOpenChange", "mở rộng hay thu gọn (điều khiển)", ""],
  ["keyboardShortcut", "phím Ctrl hoặc ⌘ + B; ô soạn thảo đã dùng phím này để in đậm thì thanh đứng yên; tắt khi trang có nhiều SidebarProvider", "true"],
  ["drawerBelow", "màn hẹp hơn mốc này thì thanh bên thành ngăn kéo: tablet (768) · desktop (1024, khi nội dung cần trọn bề ngang máy tính bảng)", "tablet"],
] as const

const SIDEBAR_PROPS = [
  ["variant", "flush (dính cạnh, viền phải) · floating (thẻ lùi 4 ở trái, trên, dưới; bo 12, viền, bóng xs)", "flush"],
  ["collapsible", "icon (thu gọn còn rail 68, Figma slim) · none (luôn mở rộng) · rail (trên máy tính luôn là rail 68; mở rộng, thu gọn khi đó dành cho cột thứ hai đặt cạnh)", "icon"],
  ["surface", "nền của thanh, mục bên trong tự đổi màu theo: white (bg-primary) · gray (bg-secondary, trang hiện tại sẫm hơn nền) · gray-lighter (bg-secondary-alt, trang hiện tại là thẻ nổi)", "white"],
  ["aria-label", "tên vùng điều hướng (thẻ nav)", "\"Main\""],
] as const

const GROUP_LABEL_PROPS = [["action", "nút cuối dòng (Figma showAction), ví dụ SidebarMenuAction", ""]] as const

const MENU_PROPS = [
  ["surface", "nền dưới danh sách khi danh sách đứng ngoài Sidebar (cột thứ hai trên nền xám): white · gray · gray-lighter", "theo Sidebar chứa nó"],
] as const

const BUTTON_PROPS = [
  ["isActive", "trang hiện tại: nền theo surface của thanh (white là bg-secondary), Semibold; liên kết ra aria-current=\"page\"", "false"],
  ["size", "sm 32 · md 36", "md"],
  ["tooltip", "chữ tooltip khi thu gọn; mặc định lấy chữ của mục", ""],
  ["render", "đổi thẻ, ví dụ render={<a href=… />} hoặc Link của Next", "button"],
] as const

const SUB_BUTTON_PROPS = [
  ["isActive", "trang hiện tại: đường brand 2 px, nền như mục cha đang chọn, Semibold, aria-current", "false"],
  ["size", "sm 32 · md 36", "md"],
  ["href, render", "liên kết (mặc định thẻ a)", ""],
] as const

const RAIL_PROPS = [
  ["icon", "icon trên nhãn: 20 (full), 24 trong khung 40 (icon)", ""],
  ["variant", "full: cả ô đổi nền bg-tertiary · icon: chỉ khung icon nổi lên thành thẻ, cho rail nền xám", "full"],
  ["isActive", "trang hiện tại: chữ Semibold text-primary, aria-current khi là liên kết", "false"],
  ["hideLabel", "ẩn nhãn khỏi màn hình, vẫn là tên đọc", "false"],
  ["render", "liên kết: render={<a href=\"…\" />}", ""],
] as const

const TRIGGER_PROPS = [
  ["accessibleLabel", "tên nút theo trạng thái: thu gọn, mở rộng, mở menu (mobile)", "Collapse sidebar, Expand sidebar, Open menu"],
  ["icon", "mặc định layout-sidebar", ""],
] as const

const CODE = `import HouseIcon from "@healing-icons/react/outline/house"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <img
            src="/logo.svg"
            alt="Healing UI"
            className="h-6 w-auto self-start"
          />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<a href="/" />} isActive>
                <HouseIcon />
                <span>Tổng quan</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header>
          <SidebarTrigger />
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}`

const COMPOSITION = `SidebarProvider (defaultOpen, open)
├── Sidebar (variant, collapsible, surface)   ← thẻ nav; mobile là Drawer trái
│   ├── SidebarHeader                         ← logo, ô tìm
│   ├── SidebarContent                        ← cuộn
│   │   ├── SidebarGroup
│   │   │   ├── SidebarGroupLabel (action)    ← Nav section header
│   │   │   └── SidebarMenu
│   │   │       └── SidebarMenuItem
│   │   │           ├── SidebarMenuButton (isActive)   ← Nav item
│   │   │           │   ├── Dot (tuỳ chọn), icon, <span>nhãn</span>, SidebarMenuBadge
│   │   │           ├── SidebarMenuAction              ← slot action
│   │   │           └── SidebarMenuSub                 ← trong CollapsibleContent
│   │   │               └── SidebarMenuSubItem
│   │   │                   └── SidebarMenuSubButton   ← Nav sub item
│   │   └── SidebarSeparator
│   └── SidebarFooter
└── SidebarInset
    └── SidebarTrigger                         ← Collapse button`

const COMPARE: readonly ComparisonItem[] = [
  ["sidebar", "điều hướng chính của ứng dụng từ 5 đích trở lên, nhiều cấp."],
  ["navigation-menu", "điều hướng ngang đầu trang, ít đích, trang marketing."],
  ["drawer", "bảng phụ cạnh nội dung (chi tiết bản ghi, bộ lọc), không phải điều hướng."],
  ["tabs", "đổi khung nội dung trong cùng trang."],
]

export default function SidebarPage() {
  return (
    <ComponentDoc
      slug="sidebar"
      status="Stable"
      figmaNodeId="18273-24635"
      description={
        <p>
          Thanh điều hướng dọc chính của ứng dụng: logo, các nhóm mục, mục con, chân thanh. Desktop rộng 280, thu gọn còn
          rail 68 chỉ có icon; dưới 768 px là ngăn kéo trái mở bằng SidebarTrigger. Cần cả thanh dựng sẵn (ô tìm, tài
          khoản, cột thứ hai) thì lấy ở <Link href="/blocks/sidebar">Blocks: Sidebar</Link>, thẻ đặt trong thanh ở{" "}
          <Link href="/blocks/sidebar-card">Blocks: Sidebar card</Link>.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thẻ nav có aria-label; mục hiện tại (isActive trên liên kết) ra aria-current=&quot;page&quot;.</li>
          <li>SidebarTrigger là nút có aria-expanded và aria-controls trỏ tới nav; tên đổi theo trạng thái; focus giữ trên nút.</li>
          <li>Thu gọn: mục chỉ còn icon nhưng vẫn có tên (chữ trong span ẩn bằng CSS) và tooltip bên phải khi rê chuột, focus.</li>
          <li>Nhóm con dùng Collapsible: nút cha có aria-expanded; Enter, Space mở, đóng.</li>
          <li>Mobile: ngăn kéo là dialog, bẫy focus, Esc đóng, trả focus về nút menu. Nút X nằm trên lớp phủ, đúng chỗ nút mở.</li>
          <li>Bấm một liên kết trong ngăn kéo thì ngăn đóng để thấy trang vừa tới; mở ở tab khác thì ngăn ở lại.</li>
          <li>Màn thấp (điện thoại xoay ngang, phóng to 400%): cả thanh cùng cuộn, không phần nào nằm ngoài tầm với.</li>
          <li>SidebarMenuAction là nút riêng cạnh mục, cỡ 24 (Figma 20): vùng bấm không chồng lên mục.</li>
          <li>Ctrl hoặc ⌘ + B thu gọn, mở rộng (aria-keyshortcuts trên nút).</li>
        </>
      }
      comparison={<ComparisonList current="sidebar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="default" title="Mặc định" note="Figma type simple, style flush: rộng 280, viền phải border-secondary. Mục cao 36, đệm 8, icon 20 fg-quaternary, chữ Medium text-secondary; trang hiện tại nền bg-secondary, Semibold text-primary. Nhóm con (Nav sub item): đường dẫn 1 px, mục hiện tại đường brand 2 px. Bấm nút trên đầu nội dung để thu gọn.">
            <SidebarDemo />
          </Section>

          <Section level={3} id="sections" title="Nhóm có tên, floating" note="Figma sections-subheadings (Nav section header: Text xs Semibold text-tertiary, nút thêm 24), sections-dividers (SidebarSeparator) và style floating (lùi 4, bo 12, bóng xs) trên nền bg-secondary. collapsible=&quot;none&quot;.">
            <SidebarSectionsDemo />
          </Section>

          <Section level={3} id="slim" title="Thu gọn" note="Figma type slim: rail 68, mục 36 × 36 chỉ icon, tooltip bên phải; badge, mũi tên, tên nhóm ẩn. defaultOpen={false}.">
            <SidebarSlimDemo />
          </Section>

          <Section level={3} id="surface" title="Nền xám" note="Figma Nav item surface. gray: thanh bg-secondary, mục đang trỏ và trang hiện tại bg-tertiary. gray-lighter: thanh bg-secondary-alt (giao diện tối trùng nền trang), trang hiện tại là thẻ nổi bg-primary-alt có viền mảnh. Đặt surface một chỗ ở Sidebar; mục, mục con, nút phụ, nút thu gọn và ngăn kéo trên điện thoại đổi theo. Ví dụ này đặt SidebarTrigger ngay trong đầu thanh: thu gọn thì nút thay chỗ logo.">
            <SidebarSurfaceDemo />
          </Section>

          <Section level={3} id="dot" title="Chấm trạng thái" note="Figma showDot và chat: Dot md đặt trước icon, trong ô 10 (className=&quot;p-px&quot;). Chấm đặc là có tin mới, vòng rỗng (variant=&quot;outline&quot;) là đã đọc. Chấm chỉ để nhìn, nên số tin chưa đọc có thêm chữ ẩn trong tên mục.">
            <SidebarDotDemo />
          </Section>

          <Section level={3} id="rail" title="Rail dọc" note="Figma Nav item (vertical): icon trên, nhãn Text xs dưới, ô đệm 8 bo 8. variant full (nền trắng: trang hiện tại nền bg-tertiary) và icon (rail nền xám bg-secondary-alt: khung icon 40 nổi lên thành thẻ). Dùng cho rail dọc, tab bar; thanh bên đầy đủ dùng SidebarMenuButton.">
            <SidebarRailDemo />
          </Section>
        </>
      }
      api={[
        { name: "SidebarProvider", rows: PROVIDER_PROPS },
        { name: "Sidebar", rows: SIDEBAR_PROPS },
        { name: "SidebarGroupLabel", rows: GROUP_LABEL_PROPS },
        { name: "SidebarMenu", rows: MENU_PROPS },
        { name: "SidebarMenuButton", rows: BUTTON_PROPS },
        { name: "SidebarMenuSubButton", rows: SUB_BUTTON_PROPS },
        { name: "SidebarRailButton", rows: RAIL_PROPS },
        { name: "SidebarTrigger", rows: TRIGGER_PROPS },
      ]}
      shadcnMap={SIDEBAR_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>variant flush, floating theo Figma (shadcn sidebar, floating, inset); collapsible icon, none, rail (không có offcanvas: Figma không có).</li>
          <li>Rút gọn: không có SidebarRail, SidebarInput, SidebarMenuSkeleton, SidebarGroupAction, SidebarGroupContent (nút của nhóm là action của SidebarGroupLabel).</li>
          <li>Mobile dùng Drawer của Healing (shadcn dùng Sheet). Rộng 280 và 68 theo biến Sidebar/width của Figma (shadcn 256 và 48).</li>
          <li>Bấm liên kết trong ngăn kéo thì ngăn tự đóng (shadcn để mở, che mất trang vừa tới); ngăn kéo có nút X thấy được.</li>
          <li>Không lưu trạng thái vào cookie: dùng open, onOpenChange nếu cần nhớ.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Nút phụ (slot action) 24 thay vì 20 và nằm cạnh mục thay vì trong mục: vùng bấm 24, không chồng.</li>
          <li>Nav item surface là prop surface của Sidebar, đặt một lần cho cả thanh thay vì từng mục. showDot, chat, showIconTrailing: đặt Dot, icon trong children.</li>
          <li>
            type dual-tier, slim có cột phụ, workspace và .Nav featured card, .Nav account card là{" "}
            <Link href="/blocks/sidebar">Blocks</Link>, dựng từ Sidebar.
          </li>
          <li>Nav item dropdown (menu mobile của Header navigation) ghép từ Collapsible và SidebarMenuButton, như nhóm con ở ví dụ đầu.</li>
          <li>Danh sách dài hơn khung có vạch 1 px ở phía còn mục khuất; Figma chỉ vẽ danh sách vừa khung.</li>
          <li>Thu gọn: Figma slim chỉ có icon, logomark; code ẩn chữ bằng CSS nên logo cần tự đổi theo useSidebar().state.</li>
        </>
      }
    />
  )
}
