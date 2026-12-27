import BellIcon from "@healing-icons/react/outline/bell"
import ChartBarIcon from "@healing-icons/react/outline/chart-bar"
import GearIcon from "@healing-icons/react/outline/gear"
import HouseIcon from "@healing-icons/react/outline/house"
import LockIcon from "@healing-icons/react/outline/lock"
import UserIcon from "@healing-icons/react/outline/user"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { TABS_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Tabs,
  TabsBadge,
  TabsContent,
  TabsList,
  TabsSelect,
  TabsSeparator,
  TabsTrigger,
  type TabsType,
} from "@/registry/healing/ui/tabs"

export const metadata = docMetadata("/docs/components/tabs")

const ROOT_PROPS = [
  ["value, defaultValue, onValueChange", "tab đang chọn", ""],
  ["orientation", "horizontal · vertical (tab dọc, mũi tên lên xuống)", "horizontal"],
] as const

const LIST_PROPS = [
  ["type", "pill-brand · pill-gray · line · line-filled-brand · line-filled-gray · line-outline · track · track-compact", "pill-brand"],
  ["size", "sm · md · lg", "sm"],
  ["fullWidth", "chia đều bề ngang", "false"],
  ["scrollButtons", "hàng tràn thì hiện nút cuộn trái, phải (không nhận Tab; bàn phím dùng mũi tên)", "false"],
  ["scrollLabels", "tên đọc hai nút cuộn", "[\"Scroll left\", \"Scroll right\"]"],
  ["activateOnFocus", "mũi tên vừa chuyển focus vừa chọn tab (Base UI)", "false"],
] as const

const PARTS = [
  ["TabsTrigger", "một tab: value, disabled, iconOnly (cần aria-label)", ""],
  ["TabsBadge", "số đếm sau chữ; viên tròn đổi màu brand khi chọn, ô trắng ở pill-gray, track", ""],
  ["TabsSeparator", "vạch ngăn nhóm tab (aria-hidden), cao theo size", ""],
  ["TabsSelect", "dưới 768 px thay hàng tab bằng Select: items (value, label), size, aria-label", ""],
  ["TabsContent", "nội dung một tab (role tabpanel), value trùng TabsTrigger", ""],
] as const

const CODE = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="overview">
  <TabsList type="line" size="md">
    <TabsTrigger value="overview">Tổng quan</TabsTrigger>
    <TabsTrigger value="members">Thành viên</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="members">…</TabsContent>
</Tabs>`

const COMPOSITION = `Tabs (value, orientation)
├── TabsList (type, size, fullWidth, scrollButtons)
│   ├── TabsTrigger (value, iconOnly)
│   │   └── icon, chữ, TabsBadge
│   └── TabsSeparator
├── TabsSelect (items, size): dưới 768 px thay TabsList
└── TabsContent (value)`

const COMPARE: readonly ComparisonItem[] = [
  ["tabs", "chuyển giữa các phần nội dung cùng cấp trong một trang; mỗi tab có panel riêng."],
  ["segmented-control", "chọn cách xem, kỳ, đơn vị của cùng nội dung."],
  ["toggle-group", "bật tắt định dạng trên thanh công cụ."],
]

const TYPES: readonly [TabsType, string][] = [
  ["pill-brand", "mặc định: nền brand nhạt khi chọn"],
  ["pill-gray", "nền xám khi chọn"],
  ["line", "gạch dưới brand"],
  ["line-filled-brand", "gạch brand và khung nền brand"],
  ["line-filled-gray", "thanh tab chính trang chi tiết có icon, số đếm"],
  ["line-outline", "bộ lọc nhẹ trong một khối"],
  ["track", "tab nổi trong rãnh"],
  ["track-compact", "rãnh sát, tab có viền"],
]

const PANELS = [
  ["overview", "Tổng quan", "Doanh thu tháng này tăng 12% so với tháng trước."],
  ["members", "Thành viên", "8 người có quyền chỉnh sửa dự án."],
  ["billing", "Thanh toán", "Gói Pro, gia hạn ngày 01/01/2027."],
  ["settings", "Cài đặt", "Đổi tên dự án, múi giờ, ngôn ngữ."],
] as const

function Triggers() {
  return PANELS.map(([v, l]) => (
    <TabsTrigger key={v} value={v}>
      {l}
    </TabsTrigger>
  ))
}

export default function TabsPage() {
  return (
    <ComponentDoc
      slug="tabs"
      status="Stable"
      figmaNodeId="1118-69893"
      description={
        <p>
          Hàng tab chuyển giữa các phần nội dung cùng cấp trong một trang. Tám kiểu nhìn (khung, gạch, rãnh), ba cỡ, ngang hoặc dọc; mỗi
          tab có panel riêng.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;tablist&quot;; mỗi tab role=&quot;tab&quot; với aria-selected, aria-controls trỏ tới tabpanel.</li>
          <li>Mũi tên trái phải (dọc: lên xuống), Home, End đi giữa các tab; Tab chỉ dừng ở tab đang chọn rồi sang panel.</li>
          <li>Tab chọn có chữ 600 kèm nền, viền hoặc gạch, không chỉ đổi màu. Tab chỉ icon cần aria-label.</li>
          <li>TabsSeparator là trang trí (aria-hidden). Mỗi tab là một trang riêng (đổi URL) thì dùng Navigation menu variant=&quot;line&quot;, không dùng Tabs.</li>
        </>
      }
      comparison={<ComparisonList current="tabs" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Tabs, TabsList, TabsTrigger, TabsContent. Panel cách hàng tab 16.">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList size="md">
                <Triggers />
              </TabsList>
              {PANELS.map(([v, , text]) => (
                <TabsContent key={v} value={v} className="text-sm text-tertiary">
                  {text}
                </TabsContent>
              ))}
            </Tabs>
          </Section>

          <Section level={3} id="type" title="Type" note="8 kiểu nhìn, size md. Họ line-filled, line-outline cao thêm 8 cho gạch.">
            <div className="flex w-full flex-col gap-3xl">
              {TYPES.map(([type, note]) => (
                <div key={type} className="flex flex-col gap-md">
                  <code className="font-mono text-xs text-tertiary">
                    {type}: {note}
                  </code>
                  <Tabs defaultValue="overview">
                    <TabsList type={type} size="md" aria-label={`Tabs ${type}`}>
                      <Triggers />
                    </TabsList>
                  </Tabs>
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm 32 (mặc định), md 36, lg 40 (chữ md, icon 20).">
            <div className="flex flex-col items-start gap-xl">
              {(["sm", "md", "lg"] as const).map((size) => (
                <Tabs key={size} defaultValue="overview">
                  <TabsList size={size} aria-label={`Tabs size ${size}`}>
                    <Triggers />
                  </TabsList>
                </Tabs>
              ))}
            </div>
          </Section>

          <Section level={3} id="icon-badge" title="Icon, số đếm, vạch ngăn" note="Icon trước chữ, TabsBadge sau chữ, TabsSeparator tách tab tổng quan khỏi nhóm còn lại.">
            <Tabs defaultValue="home" className="w-full">
              <TabsList type="line-filled-gray" size="md" aria-label="Dự án">
                <TabsTrigger value="home">
                  <HouseIcon />
                  Tổng quan
                </TabsTrigger>
                <TabsSeparator />
                <TabsTrigger value="members">
                  <UserIcon />
                  Thành viên
                  <TabsBadge>8</TabsBadge>
                </TabsTrigger>
                <TabsTrigger value="reports">
                  <ChartBarIcon />
                  Báo cáo
                </TabsTrigger>
                <TabsTrigger value="alerts">
                  <BellIcon />
                  Thông báo
                  <TabsBadge>3</TabsBadge>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </Section>

          <Section level={3} id="icon-only" title="Chỉ icon" note="iconOnly: tab vuông, cần aria-label (nên kèm Tooltip).">
            <Tabs defaultValue="home">
              <TabsList type="pill-gray" size="md" aria-label="Khu vực">
                <TabsTrigger value="home" iconOnly aria-label="Tổng quan">
                  <HouseIcon />
                </TabsTrigger>
                <TabsTrigger value="user" iconOnly aria-label="Hồ sơ">
                  <UserIcon />
                </TabsTrigger>
                <TabsTrigger value="settings" iconOnly aria-label="Cài đặt">
                  <GearIcon />
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </Section>

          <Section level={3} id="full-width" title="Chia đều" note="fullWidth: các tab chia đều bề ngang (ví dụ Đăng ký, Đăng nhập).">
            <Tabs defaultValue="signup" className="w-full max-w-(--width-md)">
              <TabsList type="track" size="md" fullWidth aria-label="Tài khoản">
                <TabsTrigger value="signup">Đăng ký</TabsTrigger>
                <TabsTrigger value="login">Đăng nhập</TabsTrigger>
              </TabsList>
              <TabsContent value="signup" className="text-sm text-tertiary">
                Tạo tài khoản mới bằng email.
              </TabsContent>
              <TabsContent value="login" className="text-sm text-tertiary">
                Đăng nhập bằng email và mật khẩu.
              </TabsContent>
            </Tabs>
          </Section>

          <Section level={3} id="scroll" title="Cuộn ngang" note="Hàng dài hơn khung thì cuộn ngang (ẩn thanh cuộn); scrollButtons hiện nút cuộn khi tràn, nút tắt ở hai đầu. Tab chọn bằng mũi tên tự cuộn vào khung.">
            <Tabs defaultValue="m1" className="w-full max-w-(--width-md)">
              <TabsList type="line" size="md" scrollButtons aria-label="Các tháng">
                {Array.from({ length: 12 }, (_, i) => (
                  <TabsTrigger key={i} value={`m${i + 1}`}>
                    Tháng {i + 1}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </Section>

          <Section level={3} id="mobile" title="Mobile" note="Figma breakpoint mobile: dưới 768 px hàng tab đổi thành Select. Đặt TabsSelect cạnh TabsList, cùng value và chữ; thu hẹp cửa sổ để xem.">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList type="line" size="md" aria-label="Dự án">
                <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                <TabsTrigger value="activity">Hoạt động</TabsTrigger>
                <TabsTrigger value="settings">Cài đặt</TabsTrigger>
              </TabsList>
              <TabsSelect
                aria-label="Dự án"
                items={[
                  { value: "overview", label: "Tổng quan" },
                  { value: "activity", label: "Hoạt động" },
                  { value: "settings", label: "Cài đặt" },
                ]}
              />
              <TabsContent value="overview" className="text-sm text-tertiary">Số liệu chính của dự án.</TabsContent>
              <TabsContent value="activity" className="text-sm text-tertiary">Thay đổi gần đây.</TabsContent>
              <TabsContent value="settings" className="text-sm text-tertiary">Tên, quyền truy cập.</TabsContent>
            </Tabs>
          </Section>

          <Section level={3} id="vertical" title="Dọc" note="orientation=&quot;vertical&quot; ở Tabs: mũi tên lên xuống, panel bên phải. Dùng cho trang Cài đặt nhiều nhóm.">
            <div className="grid w-full gap-3xl tablet:grid-cols-2">
              {(["line", "pill-gray"] as const).map((type) => (
                <Tabs key={type} defaultValue="profile" orientation="vertical">
                  <TabsList type={type} size="md" aria-label={`Cài đặt (${type})`}>
                    <TabsTrigger value="profile">
                      <UserIcon />
                      Hồ sơ
                    </TabsTrigger>
                    <TabsTrigger value="security">
                      <LockIcon />
                      Bảo mật
                    </TabsTrigger>
                    <TabsTrigger value="notify">
                      <BellIcon />
                      Thông báo
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="profile" className="text-sm text-tertiary">Tên, ảnh đại diện.</TabsContent>
                  <TabsContent value="security" className="text-sm text-tertiary">Mật khẩu, xác thực hai bước.</TabsContent>
                  <TabsContent value="notify" className="text-sm text-tertiary">Email, thông báo đẩy.</TabsContent>
                </Tabs>
              ))}
            </div>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="disabled ở TabsTrigger: cả tab mờ 50%, mũi tên bỏ qua.">
            <Tabs defaultValue="overview">
              <TabsList type="line" size="md" aria-label="Có tab tắt">
                <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                <TabsTrigger value="members">Thành viên</TabsTrigger>
                <TabsTrigger value="billing" disabled>
                  Thanh toán
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </Section>
        </>
      }
      api={[
        { name: "Tabs", rows: ROOT_PROPS },
        { name: "TabsList", rows: LIST_PROPS },
        { name: "Phần con", rows: PARTS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn TabsList có variant default, line; Healing có type 8 kiểu theo Figma và size, fullWidth.</li>
          <li>Thêm TabsBadge (số đếm), TabsSeparator (Figma Tab divider), iconOnly.</li>
        </>
      }
      shadcnMap={TABS_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Tabs và Tabs (vertical) là một component: orientation ở Tabs. type line-vertical, line-filled-vertical của Tab là line, line-filled-brand khi dọc.</li>
          <li>breakpoint mobile (đổi thành Select) là TabsSelect, showScrollButtons là scrollButtons. Hàng tab dài hơn khung luôn cuộn ngang trong hàng, tab đang chọn tự cuộn vào khung; khi đó vòng focus vẽ phía trong tab để không bị khung cuộn cắt.</li>
          <li>Nút cuộn ở phía đã hết thì mờ đi và không bấm được; Figma ẩn hẳn nút. Ẩn thì cả hàng tab xê dịch ngay dưới con trỏ đang bấm.</li>
          <li>selected là value của Tabs; showIcon, showBadge là icon, TabsBadge làm con.</li>
        </>
      }
    />
  )
}
