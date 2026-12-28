import FloppyDiskIcon from "@healing-icons/react/outline/floppy-disk"
import TrashIcon from "@healing-icons/react/outline/trash"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { ALERT_DIALOG_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  type AlertDialogType,
} from "@/registry/healing/ui/alert-dialog"
import { Button } from "@/registry/healing/ui/button"

export const metadata = docMetadata("/docs/components/alert-dialog")

const PROPS_CONTENT = [
  ["alignment", "horizontal (icon bên trái, nút canh phải) · vertical (căn giữa, nút xếp dọc rộng hết, nút chính trên) · mobile-stacked, mobile-inline (Figma Mobile dialog: rộng 361, bo 26, chữ căn trái; nút xếp dọc hoặc chia đôi)", "horizontal"],
  ["size", "sm · md · lg · xl như DialogContent", "md"],
] as const

const PROPS_HEADER = [
  ["type", "information · error · warning · success · icon-neutral: Featured icon md soft theo màu; icon-neutral là modern gray", "information"],
  ["icon", "đổi icon trong Featured icon (bắt buộc với icon-neutral); null để bỏ icon", "theo type"],
] as const

const PROPS_ACTION = [
  ["tone, hierarchy, size…", "mọi prop của Button; hành động phá huỷ dùng tone=\"danger\"", "Button primary"],
  ["(hành vi)", "bấm thì đóng; cần chờ xử lý thì dùng Button thường và tự đóng bằng open, onOpenChange", ""],
] as const

const CODE = `import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger render={<Button tone="danger" />}>
    Xoá dự án
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader type="error">
      <AlertDialogTitle>Xoá dự án "Marketing site"?</AlertDialogTitle>
      <AlertDialogDescription>
        Mọi trang và tệp sẽ bị xoá, không khôi phục được.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Huỷ</AlertDialogCancel>
      <AlertDialogAction tone="danger" onClick={() => console.log("Đã xoá")}>
        Xoá
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`

const COMPOSITION = `AlertDialog
├── AlertDialogTrigger
└── AlertDialogContent (alignment, size)
    ├── AlertDialogHeader (type, icon)
    │   ├── AlertDialogTitle
    │   └── AlertDialogDescription
    └── AlertDialogFooter
        ├── AlertDialogCancel
        └── AlertDialogAction`

const COMPARE: readonly ComparisonItem[] = [
  ["alert-dialog", "hỏi một quyết định ngắn (xoá, bỏ thay đổi), chặn tới khi chọn; bấm ra ngoài không đóng, không có nút X."],
  ["dialog", "nội dung tuỳ ý (form, chi tiết), có nút X, bấm ra ngoài đóng."],
  ["popover", "thông tin phụ cạnh nút, không chặn màn hình."],
]

const TYPES: readonly [AlertDialogType, string, string, string][] = [
  ["information", "Có bản cập nhật mới", "Tải lại trang để dùng phiên bản 2.4.", "Tải lại"],
  ["warning", "Rời trang khi chưa lưu?", "Các thay đổi chưa lưu sẽ mất.", "Rời trang"],
  ["success", "Đã xuất bản", "Trang đã có trên healing-ui.vercel.app.", "Xem trang"],
  ["error", "Xoá 3 tệp?", "Tệp sẽ bị xoá vĩnh viễn, không khôi phục được.", "Xoá"],
]

export default function AlertDialogPage() {
  return (
    <ComponentDoc
      slug="alert-dialog"
      status="Stable"
      figmaNodeId="13966-13808"
      description={
        <p>
          Hộp thoại hỏi một quyết định ngắn trước khi làm việc không hoàn tác được: xoá, bỏ thay đổi, rời trang. Có icon trạng thái,
          tiêu đề là câu hỏi, mô tả hậu quả và hai nút. Chặn màn hình tới khi người dùng chọn: bấm ra ngoài không đóng, không có nút X.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI AlertDialog: role=&quot;alertdialog&quot;, aria-modal, aria-labelledby trỏ tiêu đề, aria-describedby trỏ mô tả.</li>
          <li>Mở: focus vào nút đầu tiên trong chân, đặt AlertDialogCancel trước để focus rơi vào nút an toàn. Đóng: focus về nút mở.</li>
          <li>Esc đóng (như bấm Huỷ); bấm lớp phủ không đóng.</li>
          <li>Tiêu đề là câu hỏi, nút chính lặp động từ của tiêu đề (Xoá), không ghi &quot;Xác nhận&quot;; màu icon không phải cách duy nhất báo mức độ.</li>
        </>
      }
      comparison={<ComparisonList current="alert-dialog" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Xác nhận xoá" note="type=&quot;error&quot; và nút chính tone=&quot;danger&quot; (Figma type error).">
            <AlertDialog>
              <AlertDialogTrigger render={<Button tone="danger" hierarchy="secondary" size="sm" iconLeading={<TrashIcon />} />}>
                Xoá dự án
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader type="error">
                  <AlertDialogTitle>Xoá dự án &quot;Marketing site&quot;?</AlertDialogTitle>
                  <AlertDialogDescription>Mọi trang và tệp của dự án sẽ bị xoá, không khôi phục được.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Huỷ</AlertDialogCancel>
                  <AlertDialogAction tone="danger">Xoá</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Section>

          <Section level={3} id="type" title="Type" note="information (brand) · warning · success · error: Featured icon md soft, icon có sẵn theo type.">
            <div className="flex flex-wrap gap-md">
              {TYPES.map(([type, title, text, action]) => (
                <AlertDialog key={type}>
                  <AlertDialogTrigger render={<Button hierarchy="secondary" size="sm" />}>{type}</AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader type={type}>
                      <AlertDialogTitle>{title}</AlertDialogTitle>
                      <AlertDialogDescription>{text}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Huỷ</AlertDialogCancel>
                      <AlertDialogAction tone={type === "error" ? "danger" : "default"}>{action}</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              ))}
            </div>
          </Section>

          <Section level={3} id="vertical" title="Vertical" note="alignment=&quot;vertical&quot;: icon và chữ căn giữa, nút xếp dọc rộng hết, nút chính trên cùng.">
            <AlertDialog>
              <AlertDialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Bỏ thay đổi</AlertDialogTrigger>
              <AlertDialogContent alignment="vertical" size="sm">
                <AlertDialogHeader type="warning">
                  <AlertDialogTitle>Bỏ các thay đổi?</AlertDialogTitle>
                  <AlertDialogDescription>Bản nháp từ 10 phút trước sẽ không được lưu.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Tiếp tục sửa</AlertDialogCancel>
                  <AlertDialogAction>Bỏ thay đổi</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Section>

          <Section level={3} id="mobile" title="Mobile" note="Figma Mobile dialog: alignment=&quot;mobile-stacked&quot; (nút xếp dọc, nút chính trên; nhãn dài, 3 nút) hoặc &quot;mobile-inline&quot; (Cancel trái, nút chính phải; 2 nút nhãn ngắn). Không khung kính, bo 26; icon={null} để bỏ icon như Figma mặc định.">
            <div className="flex flex-wrap gap-md">
              <AlertDialog>
                <AlertDialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Mobile stacked</AlertDialogTrigger>
                <AlertDialogContent alignment="mobile-stacked">
                  <AlertDialogHeader icon={null}>
                    <AlertDialogTitle>Bật thông báo?</AlertDialogTitle>
                    <AlertDialogDescription>Nhận nhắc lịch hẹn và tin nhắn mới.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Để sau</AlertDialogCancel>
                    <AlertDialogAction>Bật thông báo</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <AlertDialog>
                <AlertDialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Mobile inline</AlertDialogTrigger>
                <AlertDialogContent alignment="mobile-inline">
                  <AlertDialogHeader type="error">
                    <AlertDialogTitle>Xoá ảnh này?</AlertDialogTitle>
                    <AlertDialogDescription>Ảnh sẽ bị xoá khỏi mọi album.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction tone="danger">Xoá</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </Section>

          <Section level={3} id="neutral" title="Icon trung tính" note="type=&quot;icon-neutral&quot;: Featured icon modern gray, tự chọn icon. Cho xác nhận không mang tính cảnh báo.">
            <AlertDialog>
              <AlertDialogTrigger render={<Button hierarchy="secondary" size="sm" />}>Lưu bản sao</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader type="icon-neutral" icon={<FloppyDiskIcon />}>
                  <AlertDialogTitle>Lưu bản sao của mẫu này?</AlertDialogTitle>
                  <AlertDialogDescription>Bản sao nằm trong thư mục Của tôi, mẫu gốc giữ nguyên.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Huỷ</AlertDialogCancel>
                  <AlertDialogAction>Lưu bản sao</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Section>
        </>
      }
      api={[
        { name: "AlertDialogContent", rows: PROPS_CONTENT },
        { name: "AlertDialogHeader", rows: PROPS_HEADER },
        { name: "AlertDialogAction, AlertDialogCancel", rows: PROPS_ACTION },
      ]}
      shadcnDiff={
        <>
          <li>shadcn có AlertDialogMedia (tự đặt icon) và size default, sm; Healing dùng AlertDialogHeader type (Featured icon có sẵn) và alignment theo Figma.</li>
          <li>Khung, tiêu đề, mô tả, chân dùng chung Dialog: khung kính 4 px, rộng 448 mặc định. Đang mở mà in ra giấy thì chỉ ra hộp thoại, như Dialog.</li>
        </>
      }
      shadcnMap={ALERT_DIALOG_SHADCN_MAP}
      figmaDiff={
        <>
          <li>type của Figma nằm ở AlertDialogHeader; alignment ở AlertDialogContent (header và chân cùng đổi).</li>
          <li>showActions: có hay không AlertDialogFooter.</li>
          <li>Dưới 768 px chân luôn xếp dọc rộng hết như Dialog (trừ mobile-inline).</li>
          <li>Mobile dialog (set riêng) là alignment mobile-stacked, mobile-inline của Alert dialog (role alertdialog như Figma A11y). showContent: đặt nội dung giữa header và chân.</li>
        </>
      }
    />
  )
}
