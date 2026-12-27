import BellIcon from "@healing-icons/react/outline/bell"
import BookOpenIcon from "@healing-icons/react/outline/book-open"
import CalendarIcon from "@healing-icons/react/outline/calendar"
import ChartColumnIcon from "@healing-icons/react/outline/chart-column"
import ChartTrendUpIcon from "@healing-icons/react/outline/chart-trend-up"
import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import CompassIcon from "@healing-icons/react/outline/compass"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import FileContentIcon from "@healing-icons/react/outline/file-content"
import LayersIcon from "@healing-icons/react/outline/layers"
import LifeRingIcon from "@healing-icons/react/outline/life-ring"
import MobileIcon from "@healing-icons/react/outline/mobile"
import RectLayoutGridIcon from "@healing-icons/react/outline/rect-layout-grid"
import SparkleIcon from "@healing-icons/react/outline/sparkle"
import StarIcon from "@healing-icons/react/outline/star"
import TrophyIcon from "@healing-icons/react/outline/trophy"
import UsersIcon from "@healing-icons/react/outline/users"
import VideoIcon from "@healing-icons/react/outline/video"
import WindowIcon from "@healing-icons/react/outline/window"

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
