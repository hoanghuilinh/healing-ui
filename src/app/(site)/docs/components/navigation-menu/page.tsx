import BookIcon from "@healing-icons/react/outline/book"
import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import CodeIcon from "@healing-icons/react/outline/code"
import CubeIcon from "@healing-icons/react/outline/cube"
import FolderIcon from "@healing-icons/react/outline/folder"
import HelpChatIcon from "@healing-icons/react/outline/help-chat"
import HouseIcon from "@healing-icons/react/outline/house"
import LayersIcon from "@healing-icons/react/outline/layers"
import RocketIcon from "@healing-icons/react/outline/rocket"
import UsersIcon from "@healing-icons/react/outline/users"

import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { NAVIGATION_MENU_SHADCN_MAP } from "@/lib/shadcn-map"
import { CountBadge } from "@/registry/healing/ui/count-badge"
import { Link } from "@/registry/healing/ui/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/healing/ui/navigation-menu"

export const metadata = docMetadata("/docs/components/navigation-menu")

const ROOT_PROPS = [
  [
    "variant",
    "app (Nav button: cao 32, mục hiện tại có nền) · website (Dropdown header navigation button: cao 28, Semibold) · line (Tab type line: cao 36, mục hiện tại có gạch dưới, hàng dài tự cuộn ngang)",
    "app",
  ],
  ["align", "căn panel theo mục: start · center · end", "start"],
  ["sideOffset", "khoảng cách panel dưới thanh (px)", "8"],
  [
    "anchor",
    "phần tử neo panel thay cho mục đang mở (ref hoặc element); panel toàn chiều rộng neo vào cả header",
    "",
  ],
  [
    "collisionPadding",
    "khoảng cách tối thiểu tới mép màn hình (px); panel toàn chiều rộng đặt 0",
    "16",
  ],
  [
    "popupClassName",
    "class thêm cho khung panel (ví dụ bỏ bo góc và viền khi panel rộng bằng màn hình)",
    "",
  ],
  [
    "value, defaultValue, onValueChange",
    "mục đang mở (value của NavigationMenuItem)",
    "",
  ],
  ["aria-label", "tên landmark khi trang có nhiều nav (ví dụ Chính)", ""],
] as const

const ITEM_PROPS = [
  ["value", "định danh mục, dùng với value của NavigationMenu", "tự sinh"],
] as const

const TRIGGER_PROPS = [
  ["children", "chữ của mục; mũi tên tự thêm, xoay khi mở", ""],
] as const

const CONTENT_PROPS = [
  [
    "children",
    "các NavigationMenuLink (thẻ rộng 320) hoặc nội dung tự dựng",
    "",
  ],
] as const

const LINK_PROPS = [
  ["href", "đường dẫn; dùng render={<Link href=… />} cho next/link", ""],
  [
    "active",
    'trang hiện tại: aria-current="page", chữ Semibold, nền bg-secondary (app), gạch dưới màu brand (line)',
    "false",
  ],
  ["icon", "thanh ngang: icon trước chữ · trong panel: icon 20 bên trái", ""],
  ["description", "chỉ trong panel: dòng mô tả dưới tiêu đề", ""],
  ["closeOnClick", "đóng panel khi bấm", "false"],
] as const

const CODE = `import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

<NavigationMenu aria-label="Chính">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="/" active>
        Trang chủ
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Sản phẩm</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink
          href="/analytics"
          icon={<ChartBarIcon />}
          description="Số liệu theo thời gian thực."
        >
          Phân tích
        </NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`

const COMPOSITION = `NavigationMenu (variant, align)        ← thẻ nav
└── NavigationMenuList
    ├── NavigationMenuItem
    │   └── NavigationMenuLink (href, active, icon)      ← Nav button
    └── NavigationMenuItem
        ├── NavigationMenuTrigger                         ← Nav button showChevron
        └── NavigationMenuContent                         ← panel
            └── NavigationMenuLink (icon, description)   ← Nav menu item`

const COMPARE: readonly ComparisonItem[] = [
  [
    "navigation-menu",
    "liên kết điều hướng ngang đầu trang, có panel liên kết (mega menu).",
  ],
  ["sidebar", "điều hướng dọc nhiều cấp, nhiều mục trong ứng dụng."],
  [
    "menu",
    "danh sách hành động (role menu) của một nút; không dùng cho điều hướng trang.",
  ],
  [
    "tabs",
    "chuyển khung nội dung trong cùng trang, không đổi URL. Đổi URL mà muốn trông như tab thì dùng variant line ở đây.",
  ],
]

const PRODUCTS = [
  {
    icon: <ChartBarIcon />,
    title: "Phân tích",
    desc: "Số liệu khách hàng theo thời gian thực.",
  },
  {
    icon: <UsersIcon />,
    title: "Khách hàng",
    desc: "Hồ sơ, lịch sử mua, phân nhóm.",
  },
  {
    icon: <LayersIcon />,
    title: "Tích hợp",
    desc: "Kết nối 120 công cụ bạn đang dùng.",
  },
]

const RESOURCES = [
  { icon: <BookIcon />, title: "Tài liệu", desc: "Hướng dẫn cài đặt, API." },
  {
    icon: <RocketIcon />,
    title: "Bắt đầu nhanh",
    desc: "Dựng trang đầu tiên trong 5 phút.",
  },
  { icon: <HelpChatIcon />, title: "Hỗ trợ", desc: "Hỏi đội ngũ, mở yêu cầu." },
]

function Panel({ items, prefix }: { items: typeof PRODUCTS; prefix: string }) {
  return (
    <NavigationMenuContent>
      {items.map((it) => (
        <NavigationMenuLink
          key={it.title}
          href={`#${prefix}`}
          icon={it.icon}
          description={it.desc}
        >
          {it.title}
        </NavigationMenuLink>
      ))}
    </NavigationMenuContent>
  )
}

export default function NavigationMenuPage() {
  return (
    <ComponentDoc
      slug="navigation-menu"
      status="Stable"
      figmaNodeId="18266-7342"
      description={
        <p>
          Liên kết điều hướng ngang ở đầu trang. Mục thường là liên kết; mục có
          mũi tên mở panel các liên kết kèm icon và mô tả (mega menu). Ba kiểu:
          app cho ứng dụng, website cho trang giới thiệu, line cho hàng liên kết
          trông như tab.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Thẻ nav (landmark); đặt aria-label khi trang có nhiều nav. Trang
            hiện tại: active, ra aria-current=&quot;page&quot;. Mục chỉ chứa
            trang hiện tại, còn liên kết của nó dẫn tới trang khác: thêm
            aria-current=&quot;true&quot;.
          </li>
          <li>
            Mục mở panel là nút có aria-expanded; không dùng role menu cho điều
            hướng (APG Disclosure navigation).
          </li>
          <li>
            Tab đi qua các mục; Enter, Space hoặc mũi tên xuống mở panel, Tab đi
            vào liên kết trong panel; Esc đóng và trả focus về nút.
          </li>
          <li>
            Rê chuột mở panel sau một khoảng chờ ngắn, chuyển giữa các mục đang
            mở không phải chờ lại.
          </li>
        </>
      }
      comparison={<ComparisonList current="navigation-menu" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="app"
            title="App"
            note="Figma Nav button: cao 32, chữ Medium text-secondary; hover nền bg-primary-hover; trang hiện tại (active) nền bg-secondary, chữ Semibold. Panel bo 16, viền border-secondary-alt, bóng lg, đệm 8."
          >
            <div className="h-96 w-full">
              <NavigationMenu aria-label="Ứng dụng">
                <NavigationMenuList className="flex-wrap">
                  <NavigationMenuItem>
                    <NavigationMenuLink href="#app" active>
                      Tổng quan
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Sản phẩm</NavigationMenuTrigger>
                    <Panel items={PRODUCTS} prefix="app" />
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink href="#app">Dự án</NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink href="#app">Báo cáo</NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </Section>

          <Section
            level={3}
            id="website"
            title="Website"
            note="Figma Dropdown header navigation button: cao 28, chữ Semibold, hover chỉ đổi màu chữ, mũi tên 16. Panel là Nav menu item rộng 320 (icon 20, tiêu đề Semibold, mô tả text-tertiary)."
          >
            <div className="h-96 w-full">
              <NavigationMenu variant="website" aria-label="Website">
                <NavigationMenuList className="flex-wrap gap-xl">
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Sản phẩm</NavigationMenuTrigger>
                    <Panel items={PRODUCTS} prefix="website" />
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Tài nguyên</NavigationMenuTrigger>
                    <Panel items={RESOURCES} prefix="website" />
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink href="#website">
                      Bảng giá
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </Section>

          <Section
            level={3}
            id="line"
            title="Trông như tab"
            note="variant line: các trang con của một mục, vẽ như Tabs kiểu line (cao 36, cách nhau 12, gạch dưới 2). Mỗi mục là liên kết tới một trang; chỉ đổi khung nội dung trong cùng trang thì dùng Tabs. Hàng dài hơn khung thì cuộn ngang, trang hiện tại luôn nằm trong khung."
          >
            <NavigationMenu variant="line" aria-label="Cài đặt">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#line" active>
                    Hồ sơ
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#line">
                    Thông báo
                    <CountBadge count={3} size="md" color="gray" type="soft" />
                    <span className="sr-only">chưa đọc</span>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#line">
                    Thành viên
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#line">
                    Thanh toán
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#line">Bảo mật</NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Section>

          <Section
            level={3}
            id="icon"
            title="Có icon"
            note="Figma showIconLeading: icon 20 fg-quaternary trước chữ (mục hiện tại fg-quaternary-hover)."
          >
            <NavigationMenu aria-label="Có icon">
              <NavigationMenuList className="flex-wrap">
                <NavigationMenuItem>
                  <NavigationMenuLink href="#icon" icon={<HouseIcon />} active>
                    Trang chủ
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#icon" icon={<FolderIcon />}>
                    Dự án
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#icon" icon={<CubeIcon />}>
                    Sản phẩm
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#icon" icon={<CodeIcon />}>
                    API
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Section>
        </>
      }
      api={[
        { name: "NavigationMenu", rows: ROOT_PROPS },
        { name: "NavigationMenuItem", rows: ITEM_PROPS },
        { name: "NavigationMenuTrigger", rows: TRIGGER_PROPS },
        { name: "NavigationMenuContent", rows: CONTENT_PROPS },
        { name: "NavigationMenuLink", rows: LINK_PROPS },
      ]}
      shadcnMap={NAVIGATION_MENU_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>
            Thêm variant app, website theo hai bộ nút của Figma (Nav button,
            Dropdown header navigation button) và line cho hàng liên kết trông
            như tab; shadcn một kiểu.
          </li>
          <li>
            NavigationMenuLink có icon, description: trong panel tự thành thẻ
            Nav menu item (shadcn để người dùng tự dựng ListItem).
          </li>
          <li>
            Không có NavigationMenuIndicator (Figma không có mũi tên chỉ mục).
          </li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Header navigation (18266:7342) là cả thanh đầu trang (logo, tìm
            kiếm, tài khoản, menu mobile): code chỉ lấy phần liên kết; cả thanh
            là các block <Link href="/blocks/app-header">App header</Link> và{" "}
            <Link href="/blocks/navbar">Navbar</Link>. Hàng tab của type tabs là
            variant line, vì mỗi tab ở đó là một trang.
          </li>
          <li>
            Nav button state hover, focused, disabled và current theo tương tác,
            prop active; showChevron là có NavigationMenuTrigger.
          </li>
          <li>
            Nav button iconOnly, showDot, showBadge: dùng Icon button (có dot,
            count) đặt cạnh danh sách, không phải liên kết điều hướng.
          </li>
          <li>
            Panel: code dựng kiểu simple (một cột Nav menu item); các kiểu 2
            cột, featured-posts, featured-card dựng bằng nội dung tự do trong
            NavigationMenuContent.
          </li>
          <li>
            Menu mobile (mobileOpen) là ngăn kéo của Sidebar, có sẵn trong các
            block App header.
          </li>
        </>
      }
    />
  )
}
