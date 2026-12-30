import CircleCheckIcon from "@healing-icons/react/fill/circle-check"
import CircleInfoIcon from "@healing-icons/react/fill/circle-info"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { DialogAsideDemo, DialogFooterLeadingDemo, DialogFormDemo, DialogStepsDemo } from "@/components/DialogDemos"
import { docMetadata } from "@/lib/page-metadata"
import { DIALOG_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Button } from "@/registry/healing/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogFooterLeading,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/healing/ui/dialog"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import { Link } from "@/registry/healing/ui/link"

export const metadata = docMetadata("/docs/components/dialog")

const SIZES = [
  ["sm", "384"],
  ["md", "448"],
  ["lg", "576"],
  ["xl", "768"],
] as const

const CONTENT_PROPS = [
  ["size", "sm · md · lg · xl: rộng 384, 448, 576, 768 px (màn hẹp cách mép 16)", "md"],
  ["showCloseButton", "nút X góc trên phải (Close button 3xs)", "true"],
  ["closeLabel", "tên đọc của nút X", "\"Close\""],
  ["aside", "cột bên trái: DialogAside; dùng với size lg, xl; hộp thoại hẹp hơn 512 px thì nằm trên nội dung", "không có"],
  ["initialFocus, finalFocus", "phần tử nhận focus khi mở, khi đóng (Base UI)", "ô đầu tiên; nút mở"],
  ["className", "class của khung. print:hidden: đang mở mà in thì ra trang phía sau, không ra hộp thoại", "không có"],
] as const

const ROOT_PROPS = [
  ["open, defaultOpen", "boolean: đang mở (có kiểm soát hoặc không)", "false"],
  ["onOpenChange", "(open: boolean) => void", "không có"],
  ["modal", "true: khoá cuộn và chặn bấm ra ngoài; \"trap-focus\": chỉ giữ focus", "true"],
  ["disablePointerDismissal", "true: bấm lớp phủ không đóng (form đang nhập dở)", "false"],
] as const

const HEADER_PROPS = [
  ["alignment", "left · center · inline (icon bên trái chữ)", "left"],
  ["icon", "icon nổi bật hoặc Avatar phía trên tiêu đề (inline: bên trái), cách chữ 12", "không có"],
  ["onBack", "() => void: hiện nút quay lại (Button utility 3xs chevron-left) cho hộp thoại nhiều bước", "không có"],
  ["backLabel", "tên đọc của nút quay lại", "\"Back\""],
  ["divider", "đường kẻ dưới header", "true"],
] as const

const FOOTER_PROPS = [
  ["orientation", "horizontal (nút ôm chữ, canh phải) · vertical (xếp dọc, nút chính trên cùng); màn hẹp luôn dọc · stretch (chỉ mobile: nút chia đều một hàng, phần trái nằm trên)", "horizontal"],
  ["variant", "dialog · mobile (Figma Mobile footer: chân màn hình ứng dụng, padding 16, nút lg, luôn một hàng, chừa vùng an toàn; dùng ngoài Dialog)", "dialog"],
  ["material", "chỉ mobile: solid (bg-primary) · glass (kính mờ, shadow-lg)", "solid"],
  ["divider", "đường kẻ trên footer", "true"],
] as const

const CLOSE_PROPS = [
  ["render", "nút đóng tự chọn, ví dụ <Button hierarchy=\"secondary\" />", "CloseButton 3xs"],
  ["accessibleLabel", "tên đọc khi là nút X", "\"Close\""],
] as const

// Chỉ cần khi tự dựng khung; DialogContent đã có sẵn.
const VIEWPORT_ROWS = [
  ["children", "khung tự dựng bằng Dialog.Popup của Base UI; DialogContent đã có sẵn nên không cần bọc", "không có"],
  ["--visible-top, --visible-height", "biến CSS cho khung bên trong: khoảng màn hình còn thấy khi bàn phím ảo mở; class dựng sẵn VISIBLE_CENTER, VISIBLE_MAX_HEIGHT ở @/lib/visible-area", "chỉ có khi bàn phím mở"],
  ["data-keyboard-open, data-short", "bàn phím ảo đang mở; khoảng còn thấy thấp hơn 24rem, màn ngang thì 20rem. Dùng trong khung: in-data-keyboard-open:hidden", "không có"],
] as const

const CODE = `import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger render={<Button hierarchy="secondary" />}>
    Đổi tên
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Đổi tên dự án</DialogTitle>
      <DialogDescription>Tên mới hiện cho mọi thành viên.</DialogDescription>
    </DialogHeader>
    <DialogBody>…</DialogBody>
    <DialogFooter>
      <DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>
      <Button>Lưu</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`

const COMPOSITION = `Dialog
├── DialogTrigger
└── DialogContent (size, showCloseButton, aside)
    ├── DialogAside (trong prop aside)
    ├── DialogHeader (alignment, icon)
    │   ├── DialogTitle
    │   └── DialogDescription
    ├── DialogBody
    └── DialogFooter (orientation)
        └── DialogClose`

const COMPARE: readonly ComparisonItem[] = [
  ["dialog", "hộp thoại chặn màn hình cho một việc ngắn: form 3 đến 8 trường, chia sẻ, chọn gói."],
  ["alert-dialog", "hỏi xác nhận trước hành động khó hoàn tác (xoá); không đóng khi bấm ra ngoài."],
  ["popover", "khung nhỏ cạnh nút, không chặn màn hình."],
  ["drawer", "trượt từ cạnh màn hình, cho nội dung dài hoặc xem chi tiết cạnh danh sách."],
]

function RenameDialog({ size = "md", label }: { size?: "sm" | "md" | "lg" | "xl"; label: string }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>{label}</DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>Đổi tên dự án</DialogTitle>
          <DialogDescription>Tên mới hiện cho mọi thành viên của dự án.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Field>
            <FieldLabel>Tên dự án</FieldLabel>
            <Input defaultValue="Healing UI" />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>
          <DialogClose render={<Button />}>Lưu</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function DialogPage() {
  return (
    <ComponentDoc
      slug="dialog"
      status="Stable"
      figmaNodeId="15547-11590"
      description={
        <p>
          Hộp thoại nổi giữa màn hình trên lớp phủ mờ: người dùng xử lý xong một việc ngắn (đổi tên, chia sẻ, form vài trường) rồi
          quay lại. Khung kính viền 4 px, bốn độ rộng 384 đến 768 px; header có tiêu đề, mô tả, nút X; footer có 1 đến 3 nút chia
          đều. Esc, nút X hoặc bấm ra ngoài để đóng.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Dialog: role=&quot;dialog&quot;, aria-modal, aria-labelledby trỏ DialogTitle, aria-describedby trỏ DialogDescription. Luôn có DialogTitle.</li>
          <li>Mở: focus vào phần tử bấm được đầu tiên (đổi bằng initialFocus); Tab, Shift Tab chỉ đi trong hộp thoại. Đóng: focus trả về nút mở.</li>
          <li>Esc, nút X, bấm lớp phủ đều đóng; form đang nhập dở thì đặt disablePointerDismissal để bấm ra ngoài không mất dữ liệu.</li>
          <li>Cuộn trang phía sau bị khoá khi mở; nội dung dài cuộn trong DialogBody, header và footer đứng yên.</li>
          <li>Điện thoại mở bàn phím ảo: hộp thoại tự co lại, đứng trọn phía trên bàn phím, ô đang gõ được cuộn vào chỗ thấy. Đóng bàn phím thì về như cũ.</li>
          <li>Màn quá thấp (máy nhỏ đang mở bàn phím, xoay ngang, phóng to 400%): header, footer cuộn cùng nội dung để phần giữa không bị ép còn một khe.</li>
          <li>DialogBody chỉ có chữ (điều khoản, bài viết) mà phải cuộn thì tự nhận focus: mũi tên, Space, Page Down cuộn được ngay. Có ô nhập, nút hoặc link bên trong thì không thêm điểm dừng Tab nào.</li>
          <li>Nút phá huỷ ghi rõ hành động (Xoá dự án), không ghi &quot;Xác nhận&quot;; hỏi xác nhận xoá dùng Alert dialog.</li>
        </>
      }
      comparison={<ComparisonList current="dialog" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Header (tiêu đề, mô tả, nút X), DialogBody, footer hai nút canh phải. Nút chính đặt cuối.">
            <RenameDialog label="Đổi tên" />
          </Section>

          <Section
            level={3}
            id="form"
            title="Form trong hộp thoại"
            note="Form nằm trong DialogContent, bọc phần đầu, thân và chân; class flex min-h-0 flex-col để thân cuộn riêng khi form dài. Enter trong ô nhập cũng gửi. Còn ô sai thì con trỏ về ô đó, hộp thoại ở lại; gửi được mới đóng. disablePointerDismissal: bấm nhầm ra ngoài không mất chữ đang gõ. Lỗi từ máy chủ, thư viện form: trang Forms."
          >
            <DialogFormDemo />
          </Section>

          <Section level={3} id="size" title="Size" note="sm 384 · md 448 (mặc định) · lg 576 · xl 768 px. Form nhiều cột dùng lg, xl.">
            <div className="flex flex-wrap items-center gap-md">
              {SIZES.map(([size, px]) => (
                <RenameDialog key={size} size={size} label={`${size} (${px})`} />
              ))}
            </div>
          </Section>

          <Section level={3} id="center" title="Căn giữa, có Avatar" note="DialogHeader alignment=&quot;center&quot; và icon (Figma type avatar). Footer xếp dọc, nút chính trên cùng.">
            <Dialog>
              <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Mời thành viên</DialogTrigger>
              <DialogContent size="sm">
                <DialogHeader
                  alignment="center"
                  icon={
                    <Avatar size="lg" color="brand">
                      <AvatarFallback>HL</AvatarFallback>
                    </Avatar>
                  }
                >
                  <DialogTitle>Mời Hoàng Linh vào nhóm?</DialogTitle>
                  <DialogDescription>Linh sẽ xem và sửa được mọi dự án của nhóm.</DialogDescription>
                </DialogHeader>
                <DialogFooter orientation="vertical">
                  <DialogClose render={<Button hierarchy="secondary" />}>Để sau</DialogClose>
                  <DialogClose render={<Button />}>Gửi lời mời</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Section>

          <Section level={3} id="icon" title="Có Featured icon" note="Figma type error, warning, success, information: FeaturedIcon soft theo màu trạng thái (md 40 khi có mô tả, sm 32 khi chỉ có tiêu đề); icon-neutral: type modern, color gray.">
            <Dialog>
              <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Lưu mẫu</DialogTrigger>
              <DialogContent size="sm">
                <DialogHeader
                  icon={
                    <FeaturedIcon color="success">
                      <CircleCheckIcon />
                    </FeaturedIcon>
                  }
                >
                  <DialogTitle>Đã lưu mẫu</DialogTitle>
                  <DialogDescription>Mẫu &quot;Báo giá 2027&quot; có trong thư viện của nhóm.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button hierarchy="secondary" />}>Đóng</DialogClose>
                  <DialogClose render={<Button />}>Mở mẫu</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Section>

          <Section level={3} id="steps" title="Nhiều bước, header inline" note="alignment=&quot;inline&quot;: icon bên trái chữ. onBack hiện nút quay lại (Figma showBack). Số bước đặt trong DialogFooterLeading.">
            <DialogStepsDemo />
          </Section>

          <Section
            level={3}
            id="aside"
            title="Cột phụ"
            note="aside (Figma showAside) đi với size lg, xl: DialogAside rộng 256 bên trái, cho các bước, tóm tắt hoặc ảnh giới thiệu. Ảnh hoặc video là phần tử duy nhất thì phủ kín cột. Hộp thoại hẹp hơn 512 px (điện thoại) thì cột nằm trên nội dung: phần dài nên rút gọn, ví dụ các bước còn một dòng số bước; không cần thì ẩn bằng @max-lg:hidden."
          >
            <DialogAsideDemo />
          </Section>
          <Section level={3} id="footer-leading" title="Footer có phần trái" note="DialogFooterLeading (Figma footer type checkbox, information, toggle, stepper, link-button): từ tablet đẩy nút sang phải, màn hẹp nằm trên các nút.">
            <DialogFooterLeadingDemo />
          </Section>

          <Section level={3} id="scroll" title="Nội dung dài" note="DialogBody cuộn, header và footer đứng yên. Hộp thoại cao tối đa bằng màn hình trừ 32 px.">
            <Dialog>
              <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Điều khoản</DialogTrigger>
              <DialogContent size="lg">
                <DialogHeader>
                  <DialogTitle>Điều khoản sử dụng</DialogTitle>
                  <DialogDescription>Cập nhật 16/12/2026.</DialogDescription>
                </DialogHeader>
                <DialogBody className="flex flex-col gap-lg text-secondary">
                  {Array.from({ length: 12 }, (_, i) => (
                    <p key={i}>
                      Mục {i + 1}. Healing UI là thư viện component mã nguồn mở theo giấy phép MIT. Bạn được dùng, sửa và phân phối lại
                      trong dự án cá nhân lẫn thương mại, miễn giữ thông báo bản quyền trong mã nguồn.
                    </p>
                  ))}
                </DialogBody>
                <DialogFooter>
                  <DialogClose render={<Button />}>Đã hiểu</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Section>

          <Section
            level={3}
            id="mobile-footer"
            title="Chân màn hình di động"
            note="variant=&quot;mobile&quot; (Figma Mobile footer): đặt cuối màn hình ứng dụng, ngoài Dialog. Nút Button lg; phần trái là DialogFooterLeading (information, summary, legal); stretch chia đều nút; glass kính mờ trên nội dung cuộn."
          >
            <div className="flex w-full max-w-[393px] flex-col gap-3xl">
              <DialogFooter variant="mobile">
                <Button size="lg" hierarchy="secondary">Huỷ</Button>
                <Button size="lg">Tiếp tục</Button>
              </DialogFooter>
              <DialogFooter variant="mobile">
                <Button size="lg" hierarchy="secondary">Huỷ</Button>
                <Button size="lg" tone="danger">Rời nhóm</Button>
              </DialogFooter>
              <DialogFooter variant="mobile">
                <DialogFooterLeading>
                  <CircleInfoIcon aria-hidden />
                  Đã lưu nháp
                </DialogFooterLeading>
                <Button size="lg">Gửi</Button>
              </DialogFooter>
              <DialogFooter variant="mobile">
                <DialogFooterLeading className="flex-col items-start gap-0">
                  <span className="text-sm text-tertiary">Tổng cộng</span>
                  <span className="text-lg font-semibold text-primary">1.250.000 ₫</span>
                </DialogFooterLeading>
                <Button size="lg">Thanh toán</Button>
              </DialogFooter>
              <DialogFooter variant="mobile" orientation="stretch">
                <DialogFooterLeading className="justify-center gap-xs text-xs text-tertiary">
                  Khi tiếp tục, bạn đồng ý với
                  <Link size="xs" hierarchy="gray" href="#mobile-footer">
                    Điều khoản
                  </Link>
                </DialogFooterLeading>
                <Button size="lg" hierarchy="secondary">Để sau</Button>
                <Button size="lg">Đồng ý</Button>
              </DialogFooter>
              <DialogFooter variant="mobile" orientation="vertical">
                <Button size="lg" hierarchy="secondary">Bỏ qua</Button>
                <Button size="lg">Bật thông báo</Button>
              </DialogFooter>
              <div className="overflow-hidden rounded-xl bg-[url(/examples/sample-video-poster.jpg)] bg-cover pt-7xl">
                <DialogFooter variant="mobile" material="glass" divider={false}>
                  <Button size="lg" hierarchy="secondary">Huỷ</Button>
                  <Button size="lg">Lưu ảnh</Button>
                </DialogFooter>
              </div>
            </div>
          </Section>

          <Section level={3} id="no-close" title="Không có nút X" note="showCloseButton={false}: đóng bằng nút ở chân hoặc Esc. Dùng khi footer đã có nút Huỷ rõ ràng.">
            <Dialog>
              <DialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Xuất báo cáo</DialogTrigger>
              <DialogContent size="sm" showCloseButton={false}>
                <DialogHeader divider={false}>
                  <DialogTitle>Xuất báo cáo tháng 12</DialogTitle>
                  <DialogDescription>Tệp CSV gửi tới email của bạn trong vài phút.</DialogDescription>
                </DialogHeader>
                <DialogFooter divider={false}>
                  <DialogClose render={<Button hierarchy="secondary" />}>Huỷ</DialogClose>
                  <DialogClose render={<Button />}>Xuất</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Section>
        </>
      }
      api={[
        { name: "Dialog", rows: ROOT_PROPS },
        { name: "DialogContent", rows: CONTENT_PROPS },
        { name: "DialogAside", rows: [["children, className", "ảnh, tóm tắt, các bước; chỉ để trang trí thì đặt aria-hidden (ảnh thì alt rỗng)", "không có"]] },
        { name: "DialogHeader", rows: HEADER_PROPS },
        { name: "DialogFooter", rows: FOOTER_PROPS },
        { name: "DialogFooterLeading", rows: [["children, className", "Checkbox, Switch, chữ gợi ý kèm icon, số bước, Link bên trái nút", "không có"]] },
        { name: "DialogClose", rows: CLOSE_PROPS },
        { name: "DialogViewport", rows: VIEWPORT_ROWS },
      ]}
      shadcnDiff={
        <>
          <li>Thêm size sm, md, lg, xl theo Figma; shadcn một độ rộng 384, đổi bằng className.</li>
          <li>Thêm DialogBody: padding 20 như header, cuộn riêng (shadcn tự đặt div cuộn).</li>
          <li>Thêm DialogViewport, có sẵn trong DialogContent: hộp thoại đứng trên bàn phím ảo của điện thoại (shadcn canh giữa cả màn hình, bàn phím che phần dưới).</li>
          <li>DialogHeader có alignment, icon, divider; DialogFooter có orientation, divider; màn hẹp nút xếp dọc rộng hết khung như shadcn.</li>
          <li>Nút X là CloseButton 3xs; DialogClose không có children là nút X.</li>
          <li>Bỏ showCloseButton của DialogFooter (nút Close chữ): đặt DialogClose render Button.</li>
          <li>Form đặt trong DialogContent, không bọc ra ngoài: nội dung hộp thoại được vẽ ở cuối trang, nút gửi nằm ngoài form thì bấm không có tác dụng.</li>
          <li>Đang mở mà in ra giấy: chỉ ra hộp thoại, đủ nội dung dài nhiều tờ. shadcn không có quy tắc riêng cho bản in.</li>
        </>
      }
      shadcnMap={DIALOG_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Dialog (khung màn hình có lớp phủ) và Base dialog gộp vào DialogContent; breakpoint mobile là màn hẹp tự co (cách mép 16), footer tự xếp dọc.</li>
          <li>Slot content là DialogBody; showHeader, showFooter là có hay không phần con.</li>
          <li>Footer type checkbox, information, toggle, stepper, link-button là DialogFooterLeading chứa component tương ứng; type stretch là orientation=&quot;vertical&quot;.</li>
          <li>Mobile footer (14411:16140) là DialogFooter variant=&quot;mobile&quot;: basic, danger (Button tone danger), checkbox, toggle, information, stepper, link-button, summary dùng DialogFooterLeading; stretch, information-vertical, legal là orientation=&quot;stretch&quot;; vertical là orientation=&quot;vertical&quot;.</li>
          <li>showAside là prop aside. Figma chỉ vẽ cột phụ ở màn rộng; code đặt cột lên trên nội dung khi hộp thoại hẹp hơn 512 px để không mất thông tin.</li>
          <li>Header chừa phải 56 px cho nút X ở mọi alignment (Figma left để chữ chạy dưới nút X).</li>
        </>
      }
    />
  )
}
