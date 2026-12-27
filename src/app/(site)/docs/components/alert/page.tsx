import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { ALERT_SHADCN_MAP } from "@/lib/shadcn-map"
import { Alert, AlertActions, AlertDescription, AlertText, AlertTitle, type AlertIntent } from "@/registry/healing/ui/alert"
import { Link } from "@/registry/healing/ui/link"

import { BannerExamples, DismissibleAlert } from "./examples"

export const metadata = docMetadata("/docs/components/alert")

const PROPS = [
  ["intent", "neutral · information · error · warning · success: màu và icon có sẵn", "neutral"],
  ["variant", "stroke (nền trắng, viền, bóng, Featured icon outline) · lighter (nền nhạt theo intent, icon fill 20) · chỉ banner: light, filled (nền màu intent, chữ trắng), dark (nền đảo)", "stroke"],
  ["layout", "floating (khung bo 12 trong luồng trang) · full-width (dải sát mép đầu một vùng, tiêu đề và mô tả cùng dòng) · banner (dải trạng thái cả ứng dụng dưới header, Figma System banner)", "floating"],
  ["size", "chỉ banner: md cao 44 · sm dải mảnh cao 32, mobile chỉ hiện tiêu đề", "md"],
  ["icon", "đổi icon (nên dùng với neutral); false để ẩn, khi đó tiêu đề nói rõ loại", "theo intent"],
  ["onClose", "có hàm là hiện nút X (Close button sm)", "không"],
  ["closeLabel", "tên đọc của nút X", "\"Close alert\""],
  ["role", "alert (đọc ngay) · status · none", "error, warning: alert; còn lại status"],
] as const

const PARTS = [
  ["AlertText", "bọc tiêu đề và mô tả: cách 4 (floating), cùng dòng cách 6 (full-width)", ""],
  ["AlertTitle", "Text sm Semibold text-secondary", ""],
  ["AlertDescription", "Text sm text-tertiary", ""],
  ["AlertActions", "hàng Link sm cách 12: Link gray cho phụ (Dismiss), Link color cho chính (View details); full-width nằm bên phải", ""],
] as const

const CODE = `import {
  Alert,
  AlertText,
  AlertTitle,
  AlertDescription,
  AlertActions,
} from "@/components/ui/alert"
import { Link } from "@/components/ui/link"

<Alert intent="error">
  <AlertText>
    <AlertTitle>Không lưu được thay đổi</AlertTitle>
    <AlertDescription>
      Mất kết nối máy chủ. Thử lại sau vài giây.
    </AlertDescription>
  </AlertText>
  <AlertActions>
    <Link href="/status">Xem trạng thái hệ thống</Link>
  </AlertActions>
</Alert>`

const COMPOSITION = `Alert (intent, variant, layout, icon, onClose)
├── icon theo intent (Featured icon outline hoặc icon fill)
├── AlertText
│   ├── AlertTitle
│   └── AlertDescription
├── AlertActions (Link)
└── nút X (khi có onClose)`

const COMPARE: readonly ComparisonItem[] = [
  ["alert", "thông báo nằm cố định trong trang, gắn với vùng nội dung, ở lại tới khi xử lý hoặc đóng."],
  ["alert-dialog", "chặn màn hình để hỏi một quyết định."],
  ["toast", "thông báo nổi tạm thời sau một hành động, tự ẩn."],
]

const INTENTS: readonly [AlertIntent, string, string][] = [
  ["neutral", "Bảng đang ở chế độ chỉ xem", "Chỉ chủ dự án sửa được dữ liệu."],
  ["information", "Sắp bảo trì lúc 23:00", "Hệ thống tạm dừng khoảng 15 phút."],
  ["error", "Không lưu được thay đổi", "Mất kết nối máy chủ. Thử lại sau vài giây."],
  ["warning", "Gói của bạn sắp hết hạn", "Còn 3 ngày. Gia hạn để không mất dữ liệu."],
  ["success", "Đã nhập 248 khách hàng", "Danh sách mới có trong mục Khách hàng."],
]

export default function AlertPage() {
  return (
    <ComponentDoc
      slug="alert"
      status="Stable"
      figmaNodeId="1130-81134"
      description={
        <p>
          Thông báo nằm cố định trong trang, gắn với vùng nội dung liên quan: lỗi của form, cảnh báo trong một mục, ghi chú đầu một
          bảng. Năm loại có sẵn màu và icon, hai kiểu nền, hai cách đặt (khung trong luồng trang hoặc dải sát mép).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>error, warning có role=&quot;alert&quot; (trình đọc màn hình đọc ngay khi hiện); loại khác role=&quot;status&quot;. Alert không tự lấy focus.</li>
          <li>Alert có sẵn khi tải trang thì không cần đọc ngay: đặt role=&quot;none&quot; nếu không muốn bị đọc lại.</li>
          <li>Nút X tên &quot;Close alert&quot;; Dismiss là button, View details là link có tên nói rõ đích.</li>
          <li>Icon theo loại luôn đi kèm chữ; ẩn icon thì tiêu đề phải nói rõ loại (ví dụ &quot;Lỗi: …&quot;).</li>
        </>
      }
      comparison={<ComparisonList current="alert" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="intent" title="Intent" note="Năm loại, variant stroke: Featured icon outline md theo màu loại.">
            <div className="flex w-full flex-col gap-xl">
              {INTENTS.map(([intent, title, text]) => (
                <Alert key={intent} intent={intent}>
                  <AlertText>
                    <AlertTitle>{title}</AlertTitle>
                    <AlertDescription>{text}</AlertDescription>
                  </AlertText>
                </Alert>
              ))}
            </div>
          </Section>

          <Section level={3} id="lighter" title="Lighter" note="variant=&quot;lighter&quot;: nền nhạt theo loại, không viền, icon fill 20 px. Dùng khi cần nổi bật hơn hoặc trên nền có nhiều thẻ trắng.">
            <div className="flex w-full flex-col gap-xl">
              {INTENTS.map(([intent, title, text]) => (
                <Alert key={intent} intent={intent} variant="lighter">
                  <AlertText>
                    <AlertTitle>{title}</AlertTitle>
                    <AlertDescription>{text}</AlertDescription>
                  </AlertText>
                </Alert>
              ))}
            </div>
          </Section>

          <Section level={3} id="actions" title="Hành động, nút X" note="AlertActions chứa Link sm: Bỏ qua (gray), Xem chi tiết (color). onClose hiện nút X. Dưới 768 px icon và nút X cùng một hàng, chữ xuống dưới.">
            <div className="w-full">
              <DismissibleAlert />
            </div>
          </Section>

          <Section level={3} id="full-width" title="Full width" note="layout=&quot;full-width&quot;: dải sát mép đầu một vùng (đầu bảng, đầu trang cài đặt), không bo, tiêu đề và mô tả cùng dòng, Link bên phải.">
            <div className="flex w-full flex-col gap-xl">
              <Alert intent="warning" layout="full-width">
                <AlertText>
                  <AlertTitle>Gói của bạn sắp hết hạn</AlertTitle>
                  <AlertDescription>Còn 3 ngày để gia hạn.</AlertDescription>
                </AlertText>
                <AlertActions>
                  <Link href="/docs/components">Gia hạn</Link>
                </AlertActions>
              </Alert>
              <Alert intent="information" variant="lighter" layout="full-width">
                <AlertText>
                  <AlertTitle>Sắp bảo trì lúc 23:00</AlertTitle>
                  <AlertDescription>Hệ thống tạm dừng khoảng 15 phút.</AlertDescription>
                </AlertText>
              </Alert>
            </div>
          </Section>
          <Section level={3} id="banner" title="Banner" note="layout=&quot;banner&quot; (Figma System banner): trạng thái ảnh hưởng cả ứng dụng (bảo trì, mất kết nối, email chưa xác minh), đặt ngay dưới header, mỗi màn hình tối đa một. Nội dung canh giữa, tiêu đề ∙ mô tả cùng dòng; variant filled, dark, light, lighter, stroke; size sm là dải mảnh cao 32.">
            <BannerExamples />
          </Section>
        </>
      }
      api={[
        { name: "Alert", rows: PROPS },
        { name: "Phần con", rows: PARTS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn có variant default, destructive và tự đặt icon; Healing có intent 5 loại với icon có sẵn, variant stroke, lighter và layout full-width theo Figma.</li>
          <li>AlertText bọc tiêu đề và mô tả để full-width đặt chúng cùng dòng.</li>
        </>
      }
      shadcnMap={ALERT_SHADCN_MAP}
      figmaDiff={
        <>
          <li>style thành prop variant (style trùng prop style của React); breakpoint không phải prop: dưới 768 px tự đổi bố cục.</li>
          <li>showIcon, showClose: icon={"{false}"}, onClose. showTitle, showDescription, showActions, showContent: có hay không phần con (nội dung tự do đặt sau AlertText).</li>
          <li>information stroke dùng Featured icon brand như instance Figma (mô tả Figma ghi màu info cố định; lighter dùng token info).</li>
        </>
      }
    />
  )
}
