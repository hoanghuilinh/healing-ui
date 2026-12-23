import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { DrawerActionSheetDemo, DrawerHeaderExtrasDemo, DrawerPanelDemo, DrawerSheetDemo, DrawerStepsDemo } from "@/components/DrawerDemos"
import { DRAWER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DrawerSide,
  type DrawerSize,
} from "@/registry/healing/ui/drawer"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"

export const metadata: Metadata = { title: "Drawer" }

const PROPS_ROOT = [
  ["side", "right · left · bottom · top; vuốt về phía cạnh này để đóng", "right"],
  ["open, defaultOpen, onOpenChange", "như Base UI Drawer", "false"],
  ["modal", "true · false · 'trap-focus'", "true"],
] as const
const PROPS_CONTENT = [
  ["size", "sm 384 · md 448 · lg 576 (cạnh trái, phải)", "md"],
  ["type", "default (dính cạnh) · floating (cách mép 8, bo 16) · sheet (Bottom sheet: bo trên 20, tay nắm, lề 16) · action-sheet (thẻ hành động và nút Cancel tách rời)", "default"],
  ["detent", "type sheet: fit (cao theo nội dung) · large (gần hết màn hình, như iOS)", "fit"],
  ["grabber", "type sheet: tay nắm trang trí trên đầu", "true"],
  ["showCloseButton, closeLabel", "nút X góc trên phải và tên đọc", "true, Close"],
] as const
const PROPS_PARTS = [
  ["DrawerHeader", "divider (mặc định true); icon (svg 24 hoặc DrawerHeaderIcon); onBack, backLabel (nút quay lại); actions (Link bên phải); chứa DrawerTitle (h2), DrawerDescription", "divider true, backLabel Back"],
  ["DrawerHeaderIcon", "khung tròn 48 viền border-secondary, icon 24 (Figma left-icon có mô tả)", ""],
  ["DrawerTitle", "badge: huy hiệu cuối dòng tiêu đề (Figma showNumber)", ""],
  ["DrawerBody", "lề 24 (16 dưới 768 px), khối cách 24, cuộn khi dài", ""],
  ["DrawerFooter", "layout stretch (nút chia đều, mặc định) · end (canh phải)", "stretch"],
  ["DrawerFooterLeading", "phần trái chân: Checkbox, Switch, chấm bước, Link, icon và chữ gợi ý (dùng với layout end)", ""],
  ["DrawerPanel", "Figma type=inline: aside trong trang, không lớp phủ; size, side right · left, onClose, closeLabel", "md, right"],
  ["DrawerClose", "không children: nút X (accessibleLabel là tên đọc); render={<Button />}: nút Huỷ", ""],
  ["DrawerActionGroup", "type action-sheet: thẻ bg-secondary bo 16; title (tên hộp thoại; không có thì đặt aria-label), description; menu, phím mũi tên chuyển mục", ""],
  ["DrawerActionItem", "một hành động (menuitem), bấm là đóng; tone default · danger", "default"],
  ["DrawerCancel", "nút Huỷ tách rời: Button xl secondary rộng hết", "Cancel"],
] as const

const CODE = `import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger render={<Button hierarchy="secondary" />}>Sửa hồ sơ</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Sửa hồ sơ</DrawerTitle>
      <DrawerDescription>Thay đổi hiện cho cả nhóm.</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>…</DrawerBody>
    <DrawerFooter>
      <DrawerClose render={<Button hierarchy="secondary" />}>Huỷ</DrawerClose>
      <Button>Lưu</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`

const COMPOSITION = `Drawer (side)
├── DrawerTrigger
└── DrawerContent (size, type; lớp phủ, nút X)
    ├── DrawerHeader (icon, onBack, actions)
    │   ├── DrawerTitle (h2, badge)
    │   └── DrawerDescription
    ├── DrawerBody (cuộn)
    └── DrawerFooter (layout)
        ├── DrawerFooterLeading
        └── DrawerClose · Button

DrawerPanel (inline, trong trang): DrawerHeader, DrawerBody, DrawerFooter như trên`

const COMPARE: readonly ComparisonItem[] = [
  ["drawer", "tác vụ phụ cần nhiều chỗ mà vẫn giữ ngữ cảnh trang: bộ lọc, chi tiết bản ghi, form sửa, cài đặt nhanh."],
  ["dialog", "việc ngắn, tập trung giữa màn hình."],
  ["alert-dialog", "xác nhận hoặc hành động phá huỷ."],
  ["sidebar", "điều hướng chính của app."],
]

function ProfileDrawer({ label, side, size, floating }: { label: string; side?: DrawerSide; size?: DrawerSize; floating?: boolean }) {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button hierarchy="secondary" />}>{label}</DrawerTrigger>
      <DrawerContent size={size} type={floating ? "floating" : "default"}>
        <DrawerHeader>
          <DrawerTitle>Sửa hồ sơ</DrawerTitle>
          <DrawerDescription>Thay đổi hiện cho cả nhóm.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <Field>
            <FieldLabel>Tên hiển thị</FieldLabel>
            <Input defaultValue="Hoàng Linh" />
          </Field>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" defaultValue="linh@healing.vn" />
            <FieldDescription>Dùng để đăng nhập và nhận thông báo.</FieldDescription>
          </Field>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button hierarchy="secondary" />}>Huỷ</DrawerClose>
          <DrawerClose render={<Button />}>Lưu</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default function DrawerPage() {
  return (
    <ComponentDoc
      slug="drawer"
      status="Stable"
      figmaNodeId="17022-6965"
      description={
        <p>
          Bảng trượt từ cạnh màn hình cho tác vụ phụ cần nhiều chỗ mà vẫn giữ ngữ cảnh trang: bộ lọc nhiều điều kiện, chi tiết bản ghi từ một
          dòng bảng, form sửa, cài đặt nhanh. Vuốt về phía cạnh để đóng trên màn cảm ứng.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;dialog&quot; aria-modal, nối aria-labelledby tới DrawerTitle (h2) và aria-describedby tới DrawerDescription.</li>
          <li>Mở: focus vào phần tử bấm được đầu tiên; Tab vòng trong ngăn; Esc hoặc bấm lớp phủ để đóng; đóng xong focus về nút mở.</li>
          <li>Nút X là Close button tên &quot;Close&quot; (đổi bằng closeLabel), vùng chạm 24.</li>
          <li>Vuốt để đóng chỉ là cách thêm: luôn có nút X hoặc nút Huỷ (WCAG 2.5.1).</li>
          <li>Chân: nút phụ trước, nút chính sau theo thứ tự Tab; một nút primary.</li>
          <li>
            Bàn phím ảo của điện thoại hiện lên thì khung tự co: ô đang gõ và chân luôn nằm trên bàn phím, không
            phải viết thêm gì.
          </li>
        </>
      }
      comparison={<ComparisonList current="drawer" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Mặc định cạnh phải, rộng 448, dính cạnh, bóng shadow-xl.">
            <ProfileDrawer label="Sửa hồ sơ" />
          </Section>

          <Section level={3} id="size" title="Size" note="sm 384 (bộ lọc, cài đặt nhanh) · md 448 (chi tiết, form sửa) · lg 576 (nội dung rộng, trợ lý AI).">
            <div className="flex flex-wrap gap-md">
              <ProfileDrawer label="Mở sm" size="sm" />
              <ProfileDrawer label="Mở md" size="md" />
              <ProfileDrawer label="Mở lg" size="lg" />
            </div>
          </Section>

          <Section level={3} id="floating" title="Floating" note="Cách mép 8, bo 16: hợp app nền xám, dashboard.">
            <ProfileDrawer label="Mở floating" floating />
          </Section>

          <Section level={3} id="steps" title="Nhiều bước" note="Figma showBack: onBack hiện nút quay lại. Chân layout end, chấm bước trong DrawerFooterLeading (Figma footer stepper).">
            <DrawerStepsDemo />
          </Section>
          <Section level={3} id="header-extras" title="Icon, số đếm, hành động" note="Figma left-icon, showNumber, showButton: icon (DrawerHeaderIcon khi có mô tả), DrawerTitle badge, actions. Chân có Checkbox bên trái (Figma footer checkbox).">
            <DrawerHeaderExtrasDemo />
          </Section>
          <Section level={3} id="inline" title="Inline" note="Figma type=inline: DrawerPanel nằm cạnh nội dung trang, không lớp phủ, không khoá focus; là aside có tên theo tiêu đề. Màn hẹp hơn 768 px không đủ chỗ cho hai cột: cho khung rộng hết, ẩn nội dung tới khi đóng.">
            <DrawerPanelDemo />
          </Section>
          <Section level={3} id="sheet" title="Bottom sheet" note="Figma Bottom sheet: side bottom, type sheet. Tay nắm là trang trí; luôn có nút X và chạm nền để đóng (WCAG 2.5.7). detent large cao gần hết màn hình, thân cuộn, chân dính đáy.">
            <div className="flex flex-wrap gap-md">
              <DrawerSheetDemo label="Sheet fit" />
              <DrawerSheetDemo label="Sheet large" detent="large" />
            </div>
          </Section>
          <Section level={3} id="action-sheet" title="Action sheet" note="Figma Action sheet: vài hành động ngắn cho một đối tượng. Mở thì focus mục đầu, mũi tên chuyển mục, Esc hoặc Cancel đóng. Hành động phá huỷ đặt cuối, tone danger; không quá 6 mục.">
            <DrawerActionSheetDemo />
          </Section>
          <Section level={3} id="side" title="Cạnh" note="side left, bottom, top (Figma chỉ vẽ cạnh phải; Bottom sheet xem mục trên).">
            <div className="flex flex-wrap gap-md">
              <ProfileDrawer label="Từ trái" side="left" />
              <ProfileDrawer label="Từ dưới" side="bottom" />
              <ProfileDrawer label="Từ trên" side="top" />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Drawer", rows: PROPS_ROOT },
        { name: "DrawerContent", rows: PROPS_CONTENT },
        { name: "Phần con", rows: PROPS_PARTS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn có hai component: Sheet (Dialog đặt ở cạnh) và Drawer (vaul, ngăn đáy vuốt được). Healing gộp thành Drawer trên Base UI Drawer: mọi cạnh, vuốt để đóng.</li>
          <li>Thêm size, type floating theo Figma; DrawerBody cuộn riêng giữa header, footer.</li>
        </>
      }
      shadcnMap={DRAWER_SHADCN_MAP}
      figmaDiff={
        <>
          <li>breakpoint mobile: tự co, chừa 24 bên trái để thấy nền (không là prop).</li>
          <li>Drawer header showBack, showNumber, showButton, type left-icon là prop onBack, DrawerTitle badge, actions, icon (không phải variant).</li>
          <li>Drawer footer checkbox, toggle, stepper, link-button, information là DrawerFooterLeading với nội dung tuỳ ý (layout end).</li>
          <li>type inline là DrawerPanel riêng: khác vai trò ARIA (aside trong trang, không phải dialog).</li>
          <li>Bottom sheet, Action sheet (set mobile riêng) là type sheet, action-sheet của Drawer. Bottom sheet showProgress, showSearch, showTabs: đặt Progress, Search bar, Segmented control vào DrawerBody; header type centered, featured, large-title, media chưa làm.</li>
        </>
      }
    />
  )
}
