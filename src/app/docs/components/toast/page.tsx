import type { Metadata } from "next"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { StaticToast, ToastTriggers } from "@/components/ToastDemos"
import { TOAST_SHADCN_MAP } from "@/lib/shadcn-map"
import type { ToastIntent, ToastVariant } from "@/registry/healing/ui/toast"

export const metadata: Metadata = { title: "Toast" }

const PROPS_TOAST = [
  ["title (tham số 1)", "nội dung chính", ""],
  ["description", "mô tả, chỉ hiện ở size lg", ""],
  ["intent", "neutral · information · error · warning · success (hoặc toast.info, toast.success, toast.warning, toast.error)", "neutral"],
  ["variant", "filled (nền đặc theo intent) · dark · light (nền nhạt) · stroke (nền trắng có viền)", "filled"],
  ["size", "sm (cao 32) · md (cao 36) · lg (mô tả, hai hành động)", "md"],
  ["icon", "đổi icon (nên dùng với neutral); false để ẩn", "theo intent"],
  ["action, secondaryAction", "{ label, onClick, href }; secondaryAction chỉ ở lg; bấm xong tự đóng", ""],
  ["closable", "hiện nút X", "true"],
  ["duration", "mili giây; mặc định 5000, có hành động thì không tự ẩn", "5000"],
  ["id, onDismiss, onAutoClose", "như sonner; toast() trả về id, đóng bằng toast.dismiss(id)", ""],
] as const
const PROPS_TOASTER = [
  ["position", "top-left · top-center · top-right · bottom-left · bottom-center · bottom-right", "bottom-right"],
  ["gap, visibleToasts, offset, hotkey", "như sonner", "8, 3"],
] as const

const CODE = `import { toast, Toaster } from "@/components/ui/toast"

// app/layout.tsx: đặt một lần
<Toaster />

// bất kỳ đâu
toast.success("Đã lưu thay đổi")
toast.error("Không gửi được tệp", { action: { label: "Thử lại", onClick: retry } })`

const COMPOSITION = `Toaster (sonner: hàng đợi, vị trí, vuốt, Alt+T; vùng aria-live)
└── toast() → ToastView
    ├── icon theo intent
    ├── tiêu đề (và mô tả ở lg)
    ├── hành động (Link) · hành động phụ (lg)
    └── nút X (Close button 3xs)`

const COMPARE: readonly ComparisonItem[] = [
  ["toast", "phản hồi ngắn, tự ẩn sau một thao tác (đã lưu, gửi lỗi)."],
  ["alert", "thông báo cần người dùng đọc và xử lý, nằm trong trang."],
  ["alert-dialog", "cần xác nhận trước khi làm tiếp."],
]

const INTENTS: readonly [ToastIntent, string][] = [
  ["neutral", "Đã sao chép liên kết"],
  ["information", "Có bản cập nhật mới"],
  ["success", "Đã lưu thay đổi"],
  ["warning", "Sắp hết dung lượng"],
  ["error", "Không gửi được tệp"],
]
const VARIANTS: readonly ToastVariant[] = ["filled", "dark", "light", "stroke"]

export default function ToastPage() {
  return (
    <ComponentDoc
      slug="toast"
      status="Aligned"
      figmaNodeId="13766-2045"
      description={
        <p>
          Thông báo tạm thời sau một hành động, nổi trên giao diện và tự ẩn: đã lưu, đã gửi, gửi lỗi. Hàng đợi và vị trí do sonner lo, giao diện
          theo Figma.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Toaster là vùng aria-live polite (sonner), không cướp focus; Alt+T đưa focus vào vùng thông báo.</li>
          <li>intent error thêm role=&quot;alert&quot; để đọc ngay.</li>
          <li>Tự ẩn sau 5 giây, dừng khi rê chuột hoặc focus. Toast có hành động không tự ẩn (WCAG 2.2.1); hành động quan trọng phải có đường khác trong trang.</li>
          <li>Hành động là Link dạng nút; nút X là Close button tên &quot;Close notification&quot; (đổi bằng closeLabel).</li>
          <li>Màu không là tín hiệu duy nhất: mỗi intent có icon riêng và chữ nói rõ chuyện gì.</li>
        </>
      }
      comparison={<ComparisonList current="toast" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="try" title="Thử" note="Bấm để hiện toast thật ở góc dưới phải.">
            <ToastTriggers />
          </Section>

          <Section level={3} id="intent" title="Intent" note="filled: nền đặc theo intent, chữ trắng. Icon cố định theo intent; neutral đổi được icon.">
            <div className="flex w-full max-w-[390px] flex-col gap-md">
              {INTENTS.map(([intent, title]) => (
                <StaticToast key={intent} intent={intent} title={title} action={{ label: "Xem" }} />
              ))}
            </div>
          </Section>

          <Section level={3} id="variant" title="Variant" note="filled, dark (nền tối), light (nền nhạt theo intent), stroke (nền trắng có viền).">
            <div className="flex w-full max-w-[390px] flex-col gap-md">
              {VARIANTS.map((variant) => (
                <StaticToast key={variant} variant={variant} intent="success" title={`Đã lưu thay đổi (${variant})`} action={{ label: "Hoàn tác" }} />
              ))}
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm: cao 32, chữ xs, icon 16. md: cao 36, chữ sm, icon 20. lg: tiêu đề, mô tả hai dòng, hai hành động, bo 12.">
            <div className="flex w-full max-w-[390px] flex-col gap-md">
              <StaticToast size="sm" variant="dark" title="Đã sao chép (sm)" />
              <StaticToast size="md" variant="dark" title="Đã sao chép (md)" />
              <StaticToast
                size="lg"
                variant="stroke"
                intent="information"
                title="Có bản cập nhật mới"
                description="Bản 2.4 thêm chế độ tối cho trang báo cáo. Tải lại trang để dùng."
                action={{ label: "Tải lại" }}
                secondaryAction={{ label: "Để sau" }}
               
              />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "toast(title, options)", rows: PROPS_TOAST },
        { name: "Toaster", rows: PROPS_TOASTER },
      ]}
      shadcnDiff={
        <>
          <li>shadcn Sonner dùng giao diện mặc định của sonner; Healing vẽ toast theo Figma qua toast.custom: 5 intent, 4 variant, 3 size.</li>
          <li>Tên component là Toast (file toast.tsx, export Toaster và toast) thay vì Sonner: tên chức năng, không theo tên thư viện.</li>
          <li>Có hành động thì mặc định không tự ẩn (WCAG 2.2.1); sonner mặc định 4 giây.</li>
        </>
      }
      shadcnMap={TOAST_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Property style của Figma thành variant.</li>
          <li>showIcon, showActions, showSecondaryAction, showClose, showDescription là có hay không icon, action, secondaryAction, closable, description.</li>
          <li>Notification (1135:618) và Snackbar (mobile) chưa làm.</li>
        </>
      }
    />
  )
}
