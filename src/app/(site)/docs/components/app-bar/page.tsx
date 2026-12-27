import Link from "next/link"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import DotsIcon from "@healing-icons/react/outline/dots"
import HeartIcon from "@healing-icons/react/outline/heart"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import Menu2Icon from "@healing-icons/react/outline/menu-2"
import PlusIcon from "@healing-icons/react/outline/plus"
import ShareRightIcon from "@healing-icons/react/outline/share-right"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { APP_BAR_SHADCN_MAP } from "@/lib/shadcn-map"
import { AppBar, type AppBarProps } from "@/registry/healing/ui/app-bar"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { SearchBar } from "@/registry/healing/ui/search-bar"
import { SegmentedControl, SegmentedControlItem } from "@/registry/healing/ui/segmented-control"

import { AppBarModalDemo } from "./examples"

export const metadata = docMetadata("/docs/components/app-bar")

const LINK = "text-brand-secondary underline underline-offset-2"

const PROPS = [
  ["title", "tiêu đề màn (h1; đổi bằng titleAs)", ""],
  ["platform", "ios (Navigation bar: thanh 56, nút 44, tiêu đề giữa) · android (Top app bar: thanh 64, nút 40)", "ios"],
  ["variant", "iOS: default · large-title · inline-large. Android: small · center-aligned · medium · large", "default (iOS), small (Android)"],
  ["material", "iOS: none · solid · secondary · glass · fade · overlay. Android: solid · secondary (đã cuộn)", "none (iOS), solid (Android)"],
  ["subtitle", "dòng phụ (iOS default thành tiêu đề hai dòng)", ""],
  ["leading, trailing", "nút trái (Quay lại, menu, Avatar), nút phải (1 đến 3 IconButton hoặc Button chữ)", ""],
  ["titleActions", "cạnh tiêu đề lớn (iOS large-title)", ""],
  ["accessory", "dưới tiêu đề: Search bar, Segmented control, Tabs; lề 16, dưới 8", ""],
  ["divider", "kẻ dưới border-secondary (bật khi đã cuộn)", "false"],
  ["modal", "thanh ở đầu thẻ modal (trong Drawer type sheet, detent large): đệm quanh hàng nút 12, là div thay vì header", "false"],
  ["titleAs", "h1 · h2 · div, hoặc component nhận className: trong Drawer truyền DrawerTitle", "h1"],
] as const

const CODE = `import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import PlusIcon from "@healing-icons/react/outline/plus"
import { AppBar } from "@/components/ui/app-bar"
import { IconButton } from "@/components/ui/icon-button"

<AppBar
  title="Hộp thư"
  material="glass"
  divider
  leading={
    <IconButton
      size="lg"
      hierarchy="glass"
      icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
      accessibleLabel="Quay lại"
    />
  }
  trailing={
    <IconButton
      size="lg"
      hierarchy="glass"
      icon={<PlusIcon />}
      accessibleLabel="Thư mới"
    />
  }
/>`

const COMPOSITION = `AppBar (header)
├── leading (nút trái)
├── tiêu đề (h1) và phụ đề
├── trailing (nút phải)
├── titleActions (iOS large-title)
└── accessory (Search bar, Segmented control, Tabs)`

const COMPARE: readonly ComparisonItem[] = [
  ["app-bar", "thanh đầu màn hình ứng dụng di động: quay lại, tiêu đề, hành động."],
  ["navigation-menu", "thanh điều hướng đầu trang web, nhiều mục, menu thả."],
  ["tab-bar", "điều hướng chính ở đáy màn hình di động."],
  ["drawer", "DrawerHeader là phần đầu của ngăn kéo, sheet ngắn; App bar modal khi thẻ là một màn đầy đủ, cùng kiểu thanh với các màn khác."],
]

const ios = (label: string, hierarchy: "tertiary" | "glass" | "overlay-ghost" = "tertiary") => ({
  leading: <IconButton size="lg" hierarchy={hierarchy} icon={<ChevronLeftIcon className="rtl:-scale-x-100" />} accessibleLabel={`Quay lại (${label})`} />,
  trailing: (
    <>
      <IconButton size="lg" hierarchy={hierarchy} icon={<ShareRightIcon className="rtl:-scale-x-100" />} accessibleLabel={`Chia sẻ (${label})`} />
      <IconButton size="lg" hierarchy={hierarchy} icon={<DotsIcon />} accessibleLabel={`Thêm (${label})`} />
    </>
  ),
})
const android = (label: string, one = false) => ({
  leading: <IconButton size="md" hierarchy="tertiary" icon={<Menu2Icon />} accessibleLabel={`Menu (${label})`} />,
  trailing: one ? (
    <IconButton size="md" hierarchy="tertiary" icon={<MagnifierIcon />} accessibleLabel={`Tìm (${label})`} />
  ) : (
    <>
      <IconButton size="md" hierarchy="tertiary" icon={<HeartIcon />} accessibleLabel={`Yêu thích (${label})`} />
      <IconButton size="md" hierarchy="tertiary" icon={<DotsIcon />} accessibleLabel={`Thêm (${label})`} />
    </>
  ),
})

function Frame({ children, image = false }: { children: React.ReactNode; image?: boolean }) {
  return (
    <div
      className={
        image
          ? "w-full max-w-[393px] overflow-hidden rounded-xl bg-[url(/examples/sample-video-poster.jpg)] bg-cover pb-7xl"
          : "w-full max-w-[393px] overflow-hidden rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)"
      }
    >
      {children}
      {image ? null : <div className="h-6xl" />}
    </div>
  )
}

function Bar(props: AppBarProps) {
  return (
    <Frame image={props.material === "overlay"}>
      <AppBar titleAs="div" {...props} />
    </Frame>
  )
}

export default function AppBarPage() {
  return (
    <ComponentDoc
      slug="app-bar"
      status="Stable"
      figmaNodeId="14391-111"
      description={
        <p>
          Thanh đầu màn hình ứng dụng di động: nút quay lại, tiêu đề, hành động; dáng iOS (Navigation bar) hoặc Android (Top app
          bar), tiêu đề thường hoặc lớn, nhiều kiểu nền (đặc, kính mờ, mờ dần, trên ảnh).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thanh là header; tiêu đề là h1 của màn (titleAs đổi khi trang đã có h1). Tiêu đề dài cắt một dòng bằng dấu ba chấm, người đọc màn hình vẫn nghe đủ.</li>
          <li>Nút chỉ có icon cần accessibleLabel (Quay lại, Thêm); vùng chạm iOS 44, Android 40 trong ô 48.</li>
          <li>glass, fade: khi người dùng bật Giảm trong suốt thì dùng solid. overlay: lớp phủ đen 60% giữ chữ trắng đủ tương phản; nút dùng hierarchy overlay-ghost.</li>
          <li>Nút theo nền (Figma): none, solid, secondary dùng tertiary; glass, fade dùng glass; overlay dùng overlay-ghost.</li>
          <li>Trong thẻ modal: titleAs DrawerTitle để tiêu đề của thanh cũng là tên của hộp thoại. Luôn có một nút đóng thấy được (Huỷ hoặc Xong), vì vuốt xuống không phải ai cũng làm được (WCAG 2.5.7).</li>
        </>
      }
      comparison={<ComparisonList current="app-bar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="ios" title="iOS" note="default: tiêu đề giữa màn, dài thì dùng hết chỗ giữa hai bên nút rồi mới cắt; có subtitle thành hai dòng. large-title: tiêu đề 24 đậm dưới hàng nút. inline-large: tiêu đề lớn cùng hàng nút.">
            <div className="flex w-full flex-wrap gap-4xl">
              <Bar title="Hộp thư" material="solid" divider {...ios("default")} />
              <Bar title="Nhóm thiết kế" subtitle="12 thành viên" material="solid" divider {...ios("hai dòng")} />
              <Bar
                variant="large-title"
                title="Cài đặt"
                subtitle="Tài khoản và quyền riêng tư"
                material="solid"
                {...ios("large-title")}
                titleActions={
                  <Avatar size="md">
                    <AvatarFallback>HL</AvatarFallback>
                  </Avatar>
                }
              />
              <Bar
                variant="inline-large"
                title="Ảnh"
                material="solid"
                trailing={<IconButton size="lg" hierarchy="tertiary" icon={<PlusIcon />} accessibleLabel="Thêm ảnh" />}
              />
            </div>
          </Section>
          <Section level={3} id="material" title="Material" note="secondary cho màn nền xám; glass kính mờ; fade mờ dần cho nội dung cuộn dưới thanh; overlay đặt trên ảnh, chữ trắng, nút overlay-ghost.">
            <div className="flex w-full flex-wrap gap-4xl">
              <Bar title="Cài đặt" material="secondary" {...ios("secondary")} />
              <Bar title="Thư viện" material="glass" divider {...ios("glass", "glass")} />
              <Bar title="Bảng tin" material="fade" {...ios("fade", "glass")} />
              <Bar title="Chi tiết" material="overlay" {...ios("overlay", "overlay-ghost")} />
            </div>
          </Section>
          <Section level={3} id="android" title="Android" note="small: tiêu đề 20 cạnh nút; center-aligned: tiêu đề giữa, một nút mỗi bên; medium, large: tiêu đề 24, 30 dưới hàng nút. secondary là trạng thái đã cuộn.">
            <div className="flex w-full flex-wrap gap-4xl">
              <Bar platform="android" title="Hộp thư" {...android("small")} />
              <Bar platform="android" variant="center-aligned" title="Ảnh" {...android("center-aligned", true)} />
              <Bar platform="android" variant="medium" title="Bộ sưu tập" {...android("medium")} />
              <Bar platform="android" variant="large" title="Thư viện" material="secondary" {...android("large")} />
            </div>
          </Section>
          <Section level={3} id="accessory" title="Phần dưới tiêu đề" note="accessory: ô tìm hoặc bộ chuyển cách xem đi cùng thanh. Search bar đặt ở đây tự bỏ lề và nền riêng để thẳng hàng với tiêu đề.">
            <div className="flex w-full flex-wrap gap-4xl">
              <Bar variant="large-title" title="Danh bạ" material="solid" divider {...ios("danh bạ")} accessory={<SearchBar placeholder="Tìm người" />} />
              <Bar
                title="Lịch"
                material="solid"
                divider
                {...ios("lịch")}
                accessory={
                  <SegmentedControl defaultValue="week" className="w-full" aria-label="Cách xem lịch">
                    <SegmentedControlItem value="day">Ngày</SegmentedControlItem>
                    <SegmentedControlItem value="week">Tuần</SegmentedControlItem>
                    <SegmentedControlItem value="month">Tháng</SegmentedControlItem>
                  </SegmentedControl>
                }
              />
            </div>
          </Section>
          <Section level={3} id="modal" title="Trong thẻ modal" note="modal: màn mở đè lên màn khác kiểu iOS, đặt trong Drawer type sheet, detent large. Tay nắm và nút X của Drawer tắt đi vì thanh đã có nút Huỷ, Xong.">
            <AppBarModalDemo />
          </Section>
        </>
      }
      api={[{ name: "AppBar", rows: PROPS }]}
      shadcnMap={APP_BAR_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có. Riêng Healing theo Figma (HIG Navigation bar, M3 Top app bar).</li>}
      figmaDiff={
        <>
          <li>Navigation bar (iOS) và Top app bar (Android) gộp thành AppBar platform (cùng vai trò, khác hình thức).</li>
          <li>style title-2-line là default có subtitle; style no-function (chỉ Status bar) không cần: Status bar là khung máy, không vẽ.</li>
          <li>
            hasModal là prop modal, đặt trong{" "}
            <Link href="/docs/components/drawer#sheet" className={LINK}>
              Drawer type sheet
            </Link>
            : thẻ bo trên và nền là của Drawer. Dải trang phía sau thu nhỏ và nền đen không vẽ: đó là cách iOS dựng cửa sổ, trên web lớp phủ mờ nói cùng ý.
          </li>
          <li>Top app bar scrolled=true là material secondary. .Title showChevron (tiêu đề mở menu), showBadge, overline: đặt vào title bằng ReactNode.</li>
        </>
      }
    />
  )
}
