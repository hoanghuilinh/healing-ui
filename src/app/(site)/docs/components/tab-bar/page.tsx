import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TabBarDemo } from "@/components/TabBarDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TAB_BAR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/tab-bar")

const PROPS = [
  ["aria-label", "tên vùng điều hướng (bắt buộc), ví dụ Điều hướng chính", ""],
  ["platform", "ios (mục 50, nhãn 10, nền cả mục) · android (mục 80, nhãn 12, chỉ báo viên thuốc 64 × 32)", "ios"],
  ["layout", "docked (sát đáy, viền trên) · floating (viên thuốc nổi cách mép 12, bóng shadow-lg khi solid)", "docked"],
  ["material", "solid (nền bg-primary) · glass (alpha-white-80, backdrop-blur-lg)", "solid"],
  ["itemStyle", "plain · filled · solid cho mọi mục", "docked iOS: plain; còn lại: filled"],
  ["tone", "neutral · brand: màu mục đang chọn", "neutral"],
  ["action", "nút hành động chính cạnh thanh (Figma showAction), thường Fab md", ""],
] as const
const PROPS_ITEM = [
  ["icon, label", "icon 24 và nhãn (luôn hiện)", ""],
  ["selected", "mục của trang hiện tại: aria-current=\"page\"", "false"],
  ["badge, badgeLabel", "số đếm trên icon (Count badge md đỏ) và câu đọc kèm, ví dụ 3 tin chưa đọc", ""],
  ["dot, dotLabel", "chấm đỏ trên icon và câu đọc kèm", "false"],
  ["itemStyle, tone", "ghi đè cho riêng mục", "theo TabBar"],
  ["render, href…", "đổi thẻ (Link của Next); mọi thuộc tính của a", "a"],
] as const

const CODE = `import ChatBubbleIcon from "@healing-icons/react/outline/chat-bubble"
import HouseIcon from "@healing-icons/react/outline/house"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import { TabBar, TabBarItem } from "@/components/ui/tab-bar"

<TabBar aria-label="Điều hướng chính" platform="ios">
  <TabBarItem href="/" icon={<HouseIcon />} label="Trang chủ" selected />
  <TabBarItem href="/search" icon={<MagnifierIcon />} label="Tìm kiếm" />
  <TabBarItem
    href="/inbox"
    icon={<ChatBubbleIcon />}
    label="Tin nhắn"
    badge={3}
    badgeLabel="3 tin chưa đọc"
  />
</TabBar>`

const COMPOSITION = `TabBar (nav có tên)
├── danh sách mục (ul; floating: viên thuốc)
│   └── TabBarItem (li > a)
│       ├── icon 24 (Count badge hoặc Dot)
│       └── nhãn
└── action (Fab, tuỳ chọn)`

const COMPARE: readonly ComparisonItem[] = [
  ["tab-bar", "điều hướng chính 3 đến 5 mục ở đáy màn hình di động; mỗi mục là một trang."],
  ["tabs", "đổi panel trong cùng một trang (role tablist)."],
  ["sidebar", "điều hướng chính trên web, nhiều mục, có nhóm."],
]

export default function TabBarPage() {
  return (
    <ComponentDoc
      slug="tab-bar"
      status="Stable"
      figmaNodeId="18223-509"
      description={
        <p>
          Thanh tab đáy màn hình di động cho 3 đến 5 trang chính của ứng dụng, dáng iOS hoặc Android, sát đáy hoặc nổi, nền đặc
          hoặc kính mờ. Mục có icon, nhãn, số đếm hoặc chấm báo; tuỳ chọn nút hành động chính cạnh thanh.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thanh là nav có aria-label, mục là liên kết trong danh sách; mục của trang hiện tại có aria-current=&quot;page&quot;. Không dùng role tablist vì mỗi mục mở một trang (Figma cho phép cả hai).</li>
          <li>Nhãn luôn hiện; số đếm và chấm báo ẩn với người đọc màn hình, thay bằng badgeLabel, dotLabel đọc sau nhãn (Tin nhắn, 3 tin chưa đọc).</li>
          <li>Vùng chạm: iOS cao 50, Android 80, rộng chia đều; vòng focus vẽ trong mục.</li>
          <li>Đáy chừa env(safe-area-inset-bottom); trang cần viewport-fit=cover để giá trị này có hiệu lực trên iPhone. Kính mờ: bảo đảm tương phản với nội dung cuộn phía sau.</li>
        </>
      }
      comparison={<ComparisonList current="tab-bar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="ios" title="iOS docked" note="Mặc định: plain (chỉ đổi màu icon, nhãn đậm khi chọn). filled tô nền bg-tertiary cả mục; tone brand đổi màu mục chọn.">
            <div className="flex w-full flex-wrap gap-4xl">
              <TabBarDemo label="Điều hướng iOS plain" />
              <TabBarDemo label="Điều hướng iOS filled brand" itemStyle="filled" tone="brand" />
            </div>
          </Section>
          <Section level={3} id="android" title="Android" note="Mục cao 80, nhãn 12; mục chọn có chỉ báo viên thuốc 64 × 32 quanh icon. solid tô chỉ báo bg-inverse-solid hoặc bg-brand-solid.">
            <div className="flex w-full flex-wrap gap-4xl">
              <TabBarDemo label="Điều hướng Android filled" platform="android" />
              <TabBarDemo label="Điều hướng Android solid brand" platform="android" itemStyle="solid" tone="brand" />
            </div>
          </Section>
          <Section level={3} id="floating" title="Floating và action" note="Viên thuốc nổi cách mép 12, bóng shadow-lg; glass dùng nền kính mờ. action đặt Fab md cạnh thanh.">
            <div className="flex w-full flex-wrap gap-4xl">
              <TabBarDemo label="Điều hướng nổi" layout="floating" action />
              <TabBarDemo label="Điều hướng nổi kính" layout="floating" material="glass" itemStyle="solid" />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "TabBar", rows: PROPS },
        { name: "TabBarItem", rows: PROPS_ITEM },
      ]}
      shadcnMap={TAB_BAR_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có. Riêng Healing theo Figma (HIG Tab bar, M3 Navigation bar).</li>}
      figmaDiff={
        <>
          <li>Figma gợi ý role tablist hoặc nav; code chọn nav + aria-current vì mỗi mục là một trang.</li>
          <li>Khối .Sheet safe area (home indicator) không vẽ: code chừa env(safe-area-inset-bottom).</li>
          <li>Tab bar item không thành component riêng: là phần con TabBarItem (style, tone lấy từ TabBar, ghi đè được).</li>
        </>
      }
    />
  )
}
