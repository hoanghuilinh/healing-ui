import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import {
  DrawerActionSheetDemo,
  DrawerHeaderExtrasDemo,
  DrawerNonModalDemo,
  DrawerPanelDemo,
  DrawerSheetDemo,
  DrawerSheetHeadersDemo,
  DrawerSheetListDemo,
  DrawerSnapPointsDemo,
  DrawerStepsDemo,
} from "@/components/DrawerDemos"
import { docMetadata } from "@/lib/page-metadata"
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

export const metadata = docMetadata("/docs/components/drawer")

const PROPS_ROOT = [
  ["side", "inline-end (cuối dòng: bên phải, ở trang viết từ phải sang trái là bên trái) · inline-start · right · left · bottom · top; vuốt về phía cạnh này để đóng", "inline-end"],
  ["open, defaultOpen, onOpenChange", "như Base UI Drawer", "false"],
  ["modal", "true (có lớp phủ, chỉ dùng được ngăn) · false (trang phía sau vẫn bấm, cuộn, gõ được; không có lớp phủ) · 'trap-focus' (như false nhưng phím Tab chỉ đi trong ngăn)", "true"],
  ["disablePointerDismissal", "bấm ra ngoài thì không đóng; hay đi cùng modal bằng false", "false"],
  ["snapPoints", "các nấc cao, chỉ cho side bottom. Mỗi nấc là số từ 0 đến 1 (phần của màn hình), số lớn hơn 1 (px) hoặc chuỗi '240px', '24rem'", ""],
  ["defaultSnapPoint", "nấc lúc mở", "nấc đầu của snapPoints"],
  ["snapPoint, onSnapPointChange", "tự điều khiển nấc đang đứng", ""],
  ["snapToSequentialPoints", "vuốt nhanh cũng chỉ qua từng nấc một", "false"],
] as const
const PROPS_CONTENT = [
  ["size", "sm 384 · md 448 · lg 576 (cạnh trái, phải)", "md"],
  ["type", "default (dính cạnh) · floating (cách mép 8, bo 16) · sheet (Bottom sheet: bo trên 20, tay nắm, lề 16) · action-sheet (thẻ hành động và nút Cancel tách rời)", "default"],
  ["detent", "type sheet: fit (cao theo nội dung) · large (gần hết màn hình, như iOS)", "fit"],
  ["grabber", "tay nắm trên đầu của type sheet và của ngăn có snapPoints; có nhiều nấc thì là nút đổi nấc (tên Expand, Collapse), không thì chỉ để trang trí", "true"],
  ["showCloseButton, closeLabel", "nút X góc trên phải và tên đọc", "true, Close"],
] as const
const PROPS_PARTS = [
  ["DrawerHeader", "divider (kẻ dưới: ngăn kéo có sẵn, sheet thì không); icon (svg 24 hoặc DrawerHeaderIcon); onBack, backLabel (nút quay lại); actions (Link bên phải); chứa DrawerTitle (h2), DrawerDescription", "backLabel Back"],
  ["DrawerHeader type", "default · centered (leading bên trái, actions bên phải; có hai nút này thì ẩn nút X) · featured (icon, chữ căn giữa) · large-title (tiêu đề Display xs dưới hàng nút) · media (media: ảnh hoặc video cao 160, phủ tới đỉnh sheet, tay nắm nằm trên ảnh)", "default"],
  ["DrawerHeaderIcon", "khung tròn 48 viền border-secondary, icon 24 (Figma left-icon có mô tả)", ""],
  ["DrawerTitle", "badge: huy hiệu cuối dòng tiêu đề (Figma showNumber)", ""],
  ["DrawerBody", "lề 24 (16 dưới 768 px), khối cách 24, cuộn khi dài", ""],
  ["DrawerFooter", "layout stretch (nút chia đều, mặc định) · end (canh phải)", "stretch"],
  ["DrawerFooterLeading", "phần trái chân: Checkbox, Switch, chấm bước, Link, icon và chữ gợi ý (dùng với layout end)", ""],
  ["DrawerPanel", "Figma type=inline: aside trong trang, không lớp phủ; size, side right · left, onClose, closeLabel; in ra giấy đúng phần đang thấy, thêm print:h-auto thì in hết", "md, right"],
  ["DrawerClose", "không children: nút X (accessibleLabel là tên đọc); render={<Button />}: nút Huỷ", ""],
  ["DrawerActionGroup", "danh sách hành động (menu, phím mũi tên chuyển mục). variant card: thẻ bg-secondary bo 16 của action-sheet · plain: danh sách phẳng trong DrawerBody của sheet; title, description (thẻ của action-sheet); aria-label khi tên khác tiêu đề", "card"],
  ["DrawerActionItem", "một mục cao 44, bấm là chạy rồi đóng; tone default · danger; description (chữ phụ) với layout inline (cuối hàng) · stacked (dưới nhãn); selected true · false (chọn một: menuitemradio, dấu check, mở sheet là focus mục đang chọn); chevron (mở bước tiếp theo, không đóng)", "tone default, layout inline"],
  ["DrawerCancel", "nút Huỷ tách rời: Button xl secondary rộng hết", "Cancel"],
] as const

const CODE = `import { Button } from "@/components/ui/button"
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
} from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger render={<Button hierarchy="secondary" />}>
    Sửa hồ sơ
  </DrawerTrigger>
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
    ├── DrawerHeader (type, icon, onBack, leading, actions, media)
    │   ├── DrawerTitle (h2, badge)
    │   └── DrawerDescription
    ├── DrawerBody (cuộn)
    │   └── DrawerActionGroup (variant plain) › DrawerActionItem
    └── DrawerFooter (layout)
        ├── DrawerFooterLeading
        └── DrawerClose · Button

Action sheet: DrawerContent type action-sheet › DrawerActionGroup › DrawerActionItem, rồi DrawerCancel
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
          <li>
            Mở: focus vào chính ngăn (trình đọc màn hình đọc tên ngăn, điện thoại không tự bật bàn phím), ngăn có danh sách chọn một
            thì vào mục đang chọn; muốn vào thẳng một ô thì truyền initialFocus. Tab vòng trong ngăn; Esc hoặc bấm lớp phủ để đóng;
            đóng xong focus về nút mở.
          </li>
          <li>Nút X là Close button tên &quot;Close&quot; (đổi bằng closeLabel), vùng chạm 24.</li>
          <li>Vuốt để đóng chỉ là cách thêm: luôn có nút X hoặc nút Huỷ (WCAG 2.5.1).</li>
          <li>
            Nhiều nấc cao: tay nắm là nút, bấm (hoặc Enter, Space) lên nấc kế tiếp, từ nấc cao nhất về nấc thấp nhất; ai không kéo được
            vẫn dùng đủ các nấc (WCAG 2.5.7).
          </li>
          <li>
            modal bằng false: không có aria-modal, Tab đi tiếp ra trang; Esc và nút X vẫn đóng. Ngăn che mất chỗ đang gõ trên trang thì đặt
            ngăn ở cạnh khác hoặc cho nấc thấp hơn.
          </li>
          <li>
            Slider, bộ chọn màu, dòng vuốt được, vách đổi cỡ đặt trong ngăn vẫn kéo bình thường, ngăn không chạy theo. Phần tử kéo được
            tự viết thì thêm data-base-ui-swipe-ignore (chỉ kéo ngang: giá trị &quot;x&quot;).
          </li>
          <li>Chân: nút phụ trước, nút chính sau theo thứ tự Tab; một nút primary.</li>
          <li>
            Danh sách trong sheet là menu, tên lấy từ DrawerTitle. Mục chọn một có role menuitemradio và aria-checked; đổi bước thì focus
            chuyển sang mục đang chọn của danh sách mới.
          </li>
          <li>Ảnh ở phần đầu (type media): trang trí thì alt rỗng, có nội dung thì viết alt.</li>
          <li>DrawerBody chỉ có chữ mà phải cuộn thì tự nhận focus để cuộn bằng phím, như Dialog.</li>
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
          <Section level={3} id="sheet" title="Bottom sheet" note="Figma Bottom sheet: side bottom, type sheet. Một chiều cao thì tay nắm chỉ để trang trí; luôn có nút X và chạm nền để đóng. detent large cao gần hết màn hình, thân cuộn, chân dính đáy.">
            <div className="flex flex-wrap gap-md">
              <DrawerSheetDemo label="Sheet fit" />
              <DrawerSheetDemo label="Sheet large" detent="large" />
            </div>
          </Section>
          <Section
            level={3}
            id="sheet-header"
            title="Kiểu phần đầu của sheet"
            note="Figma Bottom sheet header type. centered: leading là nút Huỷ, actions là nút Xong, có hai nút này thì ẩn nút X (sheet sửa nhanh kiểu iOS). featured: icon và chữ căn giữa, cho kết quả hoặc xác nhận. large-title: tiêu đề lớn cho sheet cao, danh sách dài. media: ảnh cao 160 phủ tới đỉnh sheet; tay nắm, nút quay lại và nút X nằm trên ảnh."
          >
            <DrawerSheetHeadersDemo />
          </Section>
          <Section
            level={3}
            id="sheet-list"
            title="Sheet danh sách"
            note="Figma Bottom sheet type=list: DrawerActionGroup variant plain trong DrawerBody, không có chân. Chạm mục là chọn rồi đóng; selected đánh dấu mục đang chọn. Mục có chevron mở bước tiếp theo trong cùng sheet, không đóng."
          >
            <DrawerSheetListDemo />
          </Section>
          <Section
            level={3}
            id="snap-points"
            title="Nhiều nấc cao"
            note="snapPoints (side bottom): mở ở nấc đầu để còn thấy trang phía sau, kéo lên hoặc bấm tay nắm để xem tiếp. Chân luôn nằm ngay đáy màn hình; bàn phím điện thoại mở thì cả sheet nhô lên trên bàn phím. Nấc đầu nên cao hơn phần đầu cộng phần chân để còn thấy nội dung."
          >
            <DrawerSnapPointsDemo />
          </Section>
          <Section
            level={3}
            id="non-modal"
            title="Không chặn trang"
            note="modal={false}: trang phía sau vẫn bấm, cuộn, gõ được. Thêm disablePointerDismissal để bấm ra ngoài không đóng ngăn. Hợp với hướng dẫn, trợ lý, chi tiết cần xem cạnh trang; việc cần làm xong mới đi tiếp thì để modal."
          >
            <DrawerNonModalDemo />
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
          <li>shadcn có hai component: Sheet (Dialog đặt ở cạnh) và Drawer (Base UI Drawer, vuốt để đóng). Healing gộp thành một Drawer trên Base UI Drawer: mọi cạnh đều vuốt được.</li>
          <li>snapPoints: tay nắm là nút bấm được, ở shadcn chỉ để trang trí nên muốn đổi nấc phải kéo. Chỉ dùng cho side bottom, như Bottom sheet trong Figma.</li>
          <li>Thêm size, type floating theo Figma; DrawerBody cuộn riêng giữa header, footer.</li>
          <li>side nhận thêm inline-start, inline-end: mở ở đầu hoặc cuối dòng, tự đổi cạnh ở trang viết từ phải sang trái.</li>
          <li>Đang mở mà in ra giấy: chỉ ra ngăn kéo, đủ nội dung dài nhiều tờ. DrawerContent có class print:hidden (menu điều hướng) thì in trang phía sau. shadcn không có quy tắc riêng cho bản in.</li>
        </>
      }
      shadcnMap={DRAWER_SHADCN_MAP}
      figmaDiff={
        <>
          <li>breakpoint mobile: tự co, chừa 24 bên trái để thấy nền (không là prop).</li>
          <li>Drawer header showBack, showNumber, showButton, type left-icon là prop onBack, DrawerTitle badge, actions, icon (không phải variant).</li>
          <li>Drawer footer checkbox, toggle, stepper, link-button, information là DrawerFooterLeading với nội dung tuỳ ý (layout end).</li>
          <li>Nhiều nấc cao, modal bằng false không phải biến thể trong Figma: vẫn là Bottom sheet và Drawer, chỉ khác phần đang thấy và lớp phủ. Sheet không có lớp phủ có sẵn viền trên để tách khỏi trang (Figma: showTopBorder).</li>
          <li>type inline là DrawerPanel riêng: khác vai trò ARIA (aside trong trang, không phải dialog).</li>
          <li>Bottom sheet, Action sheet (set mobile riêng) là type sheet, action-sheet của Drawer. Bottom sheet showProgress, showSearch, showTabs không là prop: đặt Search bar, hoặc Progress, Segmented control bọc lề ngang 16, giữa DrawerHeader và DrawerBody để chúng đứng yên khi nội dung cuộn.</li>
          <li>Bottom sheet header: showDivider là divider, bật khi nội dung đã cuộn. Có nút quay lại thì type large-title cao thêm 4 trong Figma; code giữ nguyên chiều cao để tiêu đề không nhảy khi đổi bước.</li>
        </>
      }
    />
  )
}
