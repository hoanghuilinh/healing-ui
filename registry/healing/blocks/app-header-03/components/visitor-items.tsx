import {
  BellIcon,
  BookOpenIcon,
  CalendarIcon,
  ChartColumnIcon,
  ChartTrendUpIcon,
  ChatBubbleIcon,
  CompassIcon,
  CreditCardIcon,
  EnvelopeIcon,
  FileContentIcon,
  LayersIcon,
  LifeRingIcon,
  MobileIcon,
  RectLayoutGridIcon,
  SparkleIcon,
  StarIcon,
  TrophyIcon,
  UsersIcon,
  VideoIcon,
  WindowIcon,
} from "@healing-icons/react"

import {
  HOME_PATH,
  type SidebarNavItem,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"

// Dữ liệu mẫu cho người xem chưa đăng nhập: các trang ai cũng mở được. Mục có items thì thanh đầu có hàng thứ hai.
export const VISITOR_ITEMS: SidebarNavItem[] = [
  {
    title: "Explore",
    icon: <CompassIcon />,
    items: [
      { title: "Featured", href: HOME_PATH, icon: <StarIcon /> },
      {
        title: "Popular",
        href: "#/explore/popular",
        icon: <ChartTrendUpIcon />,
      },
      { title: "New", href: "#/explore/new", icon: <SparkleIcon /> },
      {
        title: "Collections",
        href: "#/explore/collections",
        icon: <LayersIcon />,
      },
    ],
  },
  {
    title: "Templates",
    icon: <RectLayoutGridIcon />,
    items: [
      { title: "Dashboards", href: "#/templates", icon: <ChartColumnIcon /> },
      {
        title: "Landing pages",
        href: "#/templates/landing-pages",
        icon: <WindowIcon />,
      },
      {
        title: "Mobile apps",
        href: "#/templates/mobile-apps",
        icon: <MobileIcon />,
      },
      { title: "Emails", href: "#/templates/emails", icon: <EnvelopeIcon /> },
    ],
  },
  {
    title: "Community",
    icon: <UsersIcon />,
    items: [
      { title: "Discussions", href: "#/community", icon: <ChatBubbleIcon /> },
      { title: "Showcase", href: "#/community/showcase", icon: <TrophyIcon /> },
      { title: "Events", href: "#/community/events", icon: <CalendarIcon /> },
    ],
  },
  {
    title: "Learn",
    icon: <BookOpenIcon />,
    items: [
      { title: "Guides", href: "#/learn", icon: <FileContentIcon /> },
      { title: "Videos", href: "#/learn/videos", icon: <VideoIcon /> },
      { title: "Changelog", href: "#/learn/changelog", icon: <BellIcon /> },
    ],
  },
  { title: "Pricing", href: "#/pricing", icon: <CreditCardIcon /> },
  { title: "Support", href: "#/support", icon: <LifeRingIcon /> },
]
