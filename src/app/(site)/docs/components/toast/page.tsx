import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { DemoAvatar, StaticNotification, StaticSnackbar, StaticToast, ToastPromiseDemo, ToastTriggers } from "@/components/ToastDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TOAST_SHADCN_MAP } from "@/lib/shadcn-map"
import type { ToastIntent, ToastVariant } from "@/registry/healing/ui/toast"

export const metadata = docMetadata("/docs/components/toast")

const PROPS_TOAST = [
  ["title (tham số 1)", "nội dung chính", ""],
  ["description", "mô tả, chỉ hiện ở size lg", ""],
  ["intent", "neutral · information · error · warning · success (hoặc toast.info, toast.success, toast.warning, toast.error)", "neutral"],
  ["variant", "filled (nền đặc theo intent) · dark · light (nền nhạt) · stroke (nền trắng có viền)", "filled"],
  ["size", "sm (cao 32) · md (cao 36) · lg (mô tả, hai hành động)", "md"],
  ["icon", "đổi icon (nên dùng với neutral); false để ẩn", "theo intent"],
  ["loading", "việc còn đang chạy: vòng quay thay icon (icon={false} thì vẫn không có gì), không tự ẩn (hoặc toast.loading)", "false"],
  ["action, secondaryAction", "{ label, onClick, href }; secondaryAction chỉ ở lg; bấm xong tự đóng", ""],
  ["closable", "hiện nút X", "true"],
  ["duration", "mili giây; mặc định 5000, có hành động thì không tự ẩn", "5000"],
  ["id", "toast() trả về id này. Gọi lại cùng id thì thay toast đang hiện, đã đóng thì hiện toast mới; đóng bằng toast.dismiss(id), không truyền id là đóng hết", "tự sinh"],
  ["onDismiss, onAutoClose", "như sonner: gọi khi người dùng đóng, khi tự ẩn", ""],
] as const
const PROPS_PROMISE = [
  ["work (tham số 1)", "promise của việc đang chạy, hoặc hàm trả về promise", ""],
  ["loading", "lúc đang chạy: tiêu đề, hoặc { title, description, action… } khi trạng thái có phần riêng", ""],
  ["success", "lúc xong: như loading, hoặc hàm nhận giá trị trả về. Không có thì toast chỉ đóng lại", ""],
  ["error", "lúc hỏng: như loading, hoặc hàm nhận lỗi. Máy chủ trả mã 4xx, 5xx cũng là hỏng, hàm nhận Response. Bắt buộc có", ""],
  ["variant, size, closable, id, duration…", "dùng chung cho cả ba trạng thái, như toast(); duration tính từ lúc xong", ""],
  ["giá trị trả về", "promise của việc đó: await được giá trị, việc hỏng thì lỗi vẫn ném ra ở nơi await", ""],
] as const
const PROPS_VIEW = [
  ["mọi prop hình của hàm tương ứng", "title hoặc message, intent, variant, size, icon, action…", ""],
  ["onClose", "có hàm là hiện nút X (toast() thì dùng closable)", ""],
  ["closeLabel", "tên đọc nút X", "\"Close notification\""],
] as const
const PROPS_SNACKBAR = [
  ["message (tham số 1)", "thông điệp Text sm, nên gọn trong hai dòng (dài hơn thì khung cao thêm, không cắt)", ""],
  ["action", "một hành động chữ (Undo, Retry): { label, onClick | href }", ""],
  ["closable", "hiện nút X 48 (khi không tự ẩn)", "false"],
  ["duration", "ms; mặc định 10000 khi có hành động (WCAG 2.2.1), không thì 5000", ""],
] as const

const PROPS_NOTIFICATION = [
  ["title (tham số 1)", "tiêu đề, nên gọn trong hai dòng (dài hơn thì xuống dòng, không cắt)", ""],
  ["description", "mô tả Text sm text-secondary", ""],
  ["intent", "brand · success · warning · error (icon nổi bật outline, cách chữ 8) · gray (modern, cách 16); bỏ trống là không icon", "không có"],
  ["icon", "đổi glyph trong icon nổi bật", "theo intent"],
  ["avatar, time", "Avatar 40 thay icon; time cạnh tiêu đề (text-quaternary)", ""],
  ["image", "ảnh thay icon, avatar: thẻ img hoặc Image, tự phủ kín khung. Thẻ rộng từ 448: ảnh 160 cao hết thẻ ở bên trái, thẻ rộng tới 496; hẹp hơn: ảnh cao 160 nằm dưới chữ", ""],
  ["progress, progressLabel", "0 đến 100: thanh tiến độ md có nhãn dưới; gọi lại với cùng id để cập nhật", ""],
  ["progressText", "chữ dưới thanh, canh phải (Figma \"60% uploaded...\")", "số phần trăm"],
  ["action, secondaryAction", "Link brand và Link gray (phụ đứng trước); bấm xong tự đóng", ""],
  ["closable, duration, id", "như toast(); có hành động hoặc tiến độ thì không tự ẩn", "true, 5000"],
] as const
const PROPS_TOASTER = [
  ["position", "top-left · top-center · top-right · bottom-left · bottom-center · bottom-right; góc thật của màn hình", "cuối dòng: bottom-right, ở trang viết từ phải sang trái là bottom-left"],
  ["gap, visibleToasts, hotkey", "như sonner", "8, 3, Alt+T"],
  ["ref", "vùng thông báo (thẻ section)", ""],
  ["offset, mobileOffset", "cách mép màn hình như sonner; mặc định tính từ mép trên của vùng an toàn trên iPhone hoặc của thanh ở đáy (--toast-inset-bottom)", "24, 16"],
] as const

const CODE = `// app/layout.tsx: đặt một lần, cuối thẻ body
import { Toaster } from "@/components/ui/toast"

<Toaster />

// save-button.tsx: gọi toast ở bất kỳ đâu
import { toast } from "@/components/ui/toast"

toast.success("Đã lưu thay đổi")
toast.error("Không gửi được tệp", {
  action: { label: "Thử lại", onClick: () => console.log("Gửi lại") },
})`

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
      status="Stable"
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
          <li>Toaster là vùng aria-live polite (sonner), không cướp focus; Alt+T đưa focus vào vùng thông báo. Đóng toast bằng phím thì focus về đúng chỗ đang làm trước đó.</li>
          <li>intent error thêm role=&quot;alert&quot; để đọc ngay.</li>
          <li>Tab vào một toast thì cả chồng mở ra nên nút không bị toast khác che; Esc thu lại và trả focus về chỗ cũ.</li>
          <li>Việc đang chạy thì toast không tự ẩn; xong hay hỏng thì chữ đổi ngay trong toast đó và được đọc lại. Vòng quay chỉ để nhìn, nên chữ phải nói rõ việc gì đang chạy.</li>
          <li>Tự ẩn sau 5 giây, dừng khi rê chuột hoặc focus. Toast có hành động không tự ẩn (WCAG 2.2.1); hành động quan trọng phải có đường khác trong trang.</li>
          <li>Hành động là Link dạng nút; nút X là Close button tên &quot;Close notification&quot; (đổi bằng closeLabel).</li>
          <li>Màu không là tín hiệu duy nhất: mỗi intent có icon riêng và chữ nói rõ chuyện gì.</li>
          <li>Trang có thanh cố định ở đáy (Tab bar, thanh chọn nhiều hàng): đặt biến CSS --toast-inset-bottom trên :root bằng chiều cao của thanh, toast sẽ nằm phía trên, không che nút.</li>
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

          <Section level={3} id="promise" title="Việc đang chạy" note="toast.promise: một toast đi theo cả việc, từ đang chạy sang xong hoặc hỏng, không hiện thêm toast thứ hai. Đóng toast lúc đang chạy thì kết quả vẫn hiện. Không có promise sẵn thì dùng toast.loading, xong gọi toast.success hay toast.error với id nó trả về.">
            <ToastPromiseDemo />
          </Section>

          <Section level={3} id="notification" title="Notification" note="toast.notification(): thẻ 400 nền bg-primary_alt, bo 12, shadow-lg; icon nổi bật outline (brand, success, warning, error), modern (gray), avatar kèm thời gian, hoặc thanh tiến độ. Dùng NotificationView để đặt tĩnh trong trung tâm thông báo.">
            <div data-slot="notification-examples" className="flex w-full max-w-100 flex-col gap-xl">
              <StaticNotification
                intent="brand"
                title="Có bản cập nhật mới"
                description="Bản 2.4 thêm chế độ tối cho trang báo cáo."
                secondaryAction={{ label: "Bỏ qua" }}
                action={{ label: "Xem thay đổi" }}
              />
              <StaticNotification
                intent="error"
                title="Không thanh toán được"
                description="Thẻ đã hết hạn. Cập nhật thẻ để không gián đoạn dịch vụ."
                secondaryAction={{ label: "Bỏ qua" }}
                action={{ label: "Cập nhật thẻ" }}
              />
              <StaticNotification
                avatar={<DemoAvatar />}
                time="2 phút trước"
                title="Minh Tú nhắc tới bạn"
                description="“Linh xem giúp màn hình thanh toán nhé.”"
                secondaryAction={{ label: "Bỏ qua" }}
                action={{ label: "Trả lời" }}
              />
              <StaticNotification
                progress={40}
                title="Đang tải lên 3 tệp"
                description="Còn khoảng 2 phút."
                secondaryAction={{ label: "Huỷ" }}
                action={{ label: "Xem tệp" }}
              />
              <StaticNotification title="Đã lưu bản nháp" description="Bản nháp tự lưu mỗi 30 giây." />
            </div>
          </Section>
          <Section level={3} id="notification-image" title="Notification có ảnh" note="image: ảnh 160 ở bên trái, thẻ rộng 496. Trong khung hẹp hơn 448 (điện thoại, cột thông báo) ảnh xuống dưới chữ, cao 160. alt để trống khi ảnh chỉ minh hoạ cho chữ bên cạnh.">
            <div data-slot="notification-image-examples" className="flex w-full flex-col gap-xl">
              <StaticNotification
                // eslint-disable-next-line @next/next/no-img-element
                image={<img src="/examples/landscape.svg" alt="" />}
                title="Đã xong ảnh bìa mới"
                description="Ảnh dùng được cho trang chủ và thư mời. Tải về trước thứ Sáu."
                secondaryAction={{ label: "Bỏ qua" }}
                action={{ label: "Xem ảnh" }}
              />
              <div className="w-full max-w-[377px]">
                <StaticNotification
                  // eslint-disable-next-line @next/next/no-img-element
                  image={<img src="/examples/landscape.svg" alt="" />}
                  title="Đã xong ảnh bìa mới"
                  description="Ảnh dùng được cho trang chủ và thư mời. Tải về trước thứ Sáu."
                  secondaryAction={{ label: "Bỏ qua" }}
                  action={{ label: "Xem ảnh" }}
                />
              </div>
            </div>
          </Section>
          <Section level={3} id="snackbar" title="Snackbar" note="toast.snackbar(): bản mobile (Material 3) ở đáy màn hình: nền bg-inverse-solid, bo 4, cao 48 (hai dòng 68), một hành động chữ đậm, nút X tuỳ chọn. Dùng SnackbarView để vẽ tĩnh.">
            <div className="flex w-full flex-col gap-xl">
              <StaticSnackbar message="Message" actionLabel="Action" />
              <StaticSnackbar message="Đã lưu ảnh vào thư viện. Mở ứng dụng Ảnh để xem và chỉnh sửa." actionLabel="Open" closable />
              <StaticSnackbar message="Đã gửi tin nhắn" />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "toast(title, options)", rows: PROPS_TOAST },
        { name: "toast.promise(work, options)", rows: PROPS_PROMISE },
        { name: "toast.notification(title, options)", rows: PROPS_NOTIFICATION },
        { name: "toast.snackbar(message, options)", rows: PROPS_SNACKBAR },
        { name: "ToastView, NotificationView, SnackbarView (vẽ tĩnh trong trang)", rows: PROPS_VIEW },
        { name: "Toaster", rows: PROPS_TOASTER },
      ]}
      shadcnDiff={
        <>
          <li>shadcn có hai bản: Toast (Base UI Toast, gọi toast.add) và Sonner (giao diện mặc định của sonner). Healing dùng hàng đợi của sonner và tự vẽ toast theo Figma: 5 intent, 4 variant, 3 size.</li>
          <li>Tên component là Toast (tệp toast.tsx, export Toaster và toast): tên chức năng, không theo tên thư viện. Cách gọi toast(…) giữ như sonner.</li>
          <li>Có hành động thì mặc định không tự ẩn (WCAG 2.2.1); sonner mặc định 4 giây.</li>
          <li>toast.promise bắt buộc có error: hỏng mà toast chỉ biến mất thì trông như đã xong. Mỗi trạng thái nhận thêm action, description, intent riêng.</li>
        </>
      }
      shadcnMap={TOAST_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Property style của Figma thành variant.</li>
          <li>showIcon, showActions, showSecondaryAction, showClose, showDescription là có hay không icon, action, secondaryAction, closable, description.</li>
          <li>Notification (1135:618) là toast.notification() và NotificationView; type theo intent, avatar, image, progress. breakpoint mobile là cùng bố cục co theo bề rộng; riêng loại có ảnh đổi sang xếp dọc khi thẻ hẹp hơn 448.</li>
          <li>Snackbar (17018:7843, mobile) là toast.snackbar() và SnackbarView.</li>
          <li>Việc đang chạy không phải biến thể trong Figma: Toast intent neutral, icon đổi sang vòng quay. Code có sẵn loading, toast.loading, toast.promise.</li>
        </>
      }
    />
  )
}
