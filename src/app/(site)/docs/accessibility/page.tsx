import Link from "next/link"

import { CodeBlock, PropsTable, Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { HighContrastDemo } from "@/components/HighContrastDemo"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { docMetadata } from "@/lib/page-metadata"

export const metadata = docMetadata("/docs/accessibility")

const C = ({ children }: { children: string }) => (
  <code className="font-mono text-primary">{children}</code>
)

const BUILT_IN = [
  [
    "Bàn phím",
    "Phím theo mẫu WAI-ARIA. Bảng phím nằm ở mục Accessibility trên trang của từng component.",
  ],
  [
    "Vòng focus",
    "Phần tử đang focus luôn thấy rõ, không bị khung cuộn cắt hay phần tử bên cạnh che.",
  ],
  [
    "Trình đọc màn hình",
    "Tên, vai trò, trạng thái của từng phần. Câu đọc đổi theo ngôn ngữ của ứng dụng.",
  ],
  [
    "Ô nhập trong form",
    "Đặt trong Field là nhãn, gợi ý, lỗi tự nối, kể cả ô nhiều phần như Rating, Date picker, Color picker. Bấm nhãn chỉ đưa focus, không đổi giá trị.",
  ],
  [
    "Phần bị khoá",
    "Khoá Field hoặc FieldSet thì mọi phần bên trong khoá theo, phím Tab bỏ qua, giá trị vẫn đọc được. Khung bị khoá mờ một lần, trỏ hay nhấn vào không đổi màu.",
  ],
  [
    "Tương phản",
    "Chữ từ 4,5:1, icon mang nghĩa từ 3:1, ở giao diện sáng, tối, mọi màu brand và neutral.",
  ],
  ["Vùng bấm", "Đủ 24 px, hoặc cách nút bên cạnh đủ xa (WCAG 2.5.8)."],
  [
    "Phóng to, màn hình hẹp",
    "Dùng được ở bề rộng 320 px (tương đương phóng to 400% trên màn hình 1280 px), không phải cuộn ngang cả trang.",
  ],
  [
    "Chữ dài",
    "Tên dài, bản dịch dài, từ không ngắt được vẫn nằm trong khung và không đè lên chữ bên cạnh.",
  ],
  [
    "Tự giãn chữ",
    "Người đọc giãn dòng, giãn chữ, giãn từ bằng tiện ích của trình duyệt (WCAG 1.4.12) thì không mất chữ nào.",
  ],
  [
    "Giảm chuyển động",
    "Người dùng bật giảm chuyển động thì component đổi trạng thái ngay, không trượt, không phóng.",
  ],
  [
    "Tương phản cao",
    "Khung, mục đang chọn, vòng focus vẫn đủ khi Windows thay hết màu của trang.",
  ],
] as const

const LONG_TEXT = [
  [
    "Nút, tab, nhãn, huy hiệu",
    "Một dòng, hết chỗ thì có dấu ba chấm, rê chuột vào thì đọc được đủ. Nhiều nút chung một hàng thì chỉ nút dài hẹp lại, nút ngắn vẫn đọc đủ.",
  ],
  [
    "Lựa chọn trong Select, Combobox, Menu",
    "Xuống dòng. Hai lựa chọn giống nhau ở đầu câu mà bị cắt thì không phân biệt được.",
  ],
  [
    "Hàng nút của Card, Dialog, Drawer",
    "Không đủ chỗ thì xếp thành hai hàng, nút chính nằm trên.",
  ],
  ["Tiêu đề, mô tả, thông báo", "Xuống dòng, từ quá dài thì ngắt."],
  ["Khung nổi", "Không bao giờ rộng hơn màn hình, kể cả ở 320 px."],
  [
    "Nhãn trục của biểu đồ",
    "Hai dòng rồi mới có dấu ba chấm. Tên đầy đủ nằm trong tooltip và bảng dữ liệu cho trình đọc màn hình.",
  ],
] as const

const TOUCH: [string, React.ReactNode][] = [
  [
    "Chữ trong ô nhập",
    <>
      Thẻ input, textarea, select tự lên 16 px, kể cả thẻ bạn tự viết: chữ nhỏ
      hơn thì iPhone phóng to cả trang khi chạm vào ô. Chiều cao component không
      đổi. Muốn giữ cỡ nhỏ thì đặt thẳng số đo, ví dụ <C>text-[14px]</C>.
    </>,
  ],
  [
    "Cỡ của ô, nút",
    "Form cho điện thoại dùng size md hoặc lg, cao 40 và 44 px.",
  ],
  [
    "Nội dung chờ rê chuột",
    <>
      Điện thoại không rê chuột được. Thêm <C>[@media(hover:none)]:</C> trước
      class làm nó hiện, như ví dụ dưới.
    </>,
  ],
  [
    "Lời giải thích",
    <>
      Tooltip không mở bằng chạm, chỉ dùng cho tên nút và phím tắt. Lời giải
      thích dùng Popover có <C>openOnHover</C>: rê chuột, bấm, chạm đều mở.
    </>,
  ],
  [
    "Chọn ngày",
    <>
      <C>DatePicker</C> có <C>{'presentation="auto"'}</C>: ngăn kéo từ dưới lên
      trên điện thoại, khung cạnh nút trên máy tính.
    </>,
  ],
  [
    "Thứ bị bỏ bớt trên màn hẹp",
    "Đổi cách bày thì được, bỏ địa chỉ, giá, link hay nút thì không: nhiều người chỉ dùng điện thoại.",
  ],
]

const CLASSES: [string, React.ReactNode][] = [
  [
    "forced-edge",
    "Khung chỉ thấy được nhờ màu nền hoặc bóng đổ, ví dụ thẻ nền xám. Thêm viền 1 px.",
  ],
  [
    "forced-highlight",
    <>
      Mục đang chọn: tô màu chọn của hệ thống, chữ và icon bên trong tự đổi
      theo. Viết kèm trạng thái: <C>aria-pressed:forced-highlight</C>,{" "}
      <C>data-checked:forced-highlight</C>.
    </>,
  ],
  [
    "forced-action",
    "Nút chính: tô như trên. Khi bị khoá thì bỏ nền, còn viền và chữ xám.",
  ],
  [
    "forced-hover",
    <>
      Nền khi rê chuột là màu không có đuôi <C>-hover</C>. Viết{" "}
      <C>hover:forced-hover</C> thì viền đổi màu thay cho nền.
    </>,
  ],
  [
    "forced-track",
    "Rãnh mảnh của thanh tiến trình, thanh trượt: viền nằm ngoài để không che phần đã tô.",
  ],
  [
    "forced-focus-ring",
    <>
      Vòng focus bạn tự viết bằng box-shadow:{" "}
      <C>focus-visible:forced-focus-ring</C>.
    </>,
  ],
  [
    "forced-colors:border",
    <>
      Đường kẻ vẽ bằng bóng inset: thêm viền thật ở đúng cạnh đó, ví dụ{" "}
      <C>forced-colors:border-b</C>.
    </>,
  ],
  [
    "forced-color-adjust-none",
    "Màu mang nghĩa như ô chọn màu, cột biểu đồ: giữ nguyên màu. Luôn kèm chữ.",
  ],
]

const OPTION = `import CheckIcon from "@healing-icons/react/outline/check"

function PlanOption({ name, selected }: { name: string; selected: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className="rounded-lg bg-secondary p-xl forced-edge outline-none hover:bg-secondary-hover focus-visible:shadow-focus-ring aria-pressed:forced-highlight aria-pressed:bg-brand-primary"
    >
      {name}
      {selected && <CheckIcon className="size-5 text-fg-brand-primary" />}
    </button>
  )
}`

const REVEAL = `import TrashIcon from "@healing-icons/react/outline/trash"
import { ButtonUtility } from "@/components/ui/button-utility"

<li className="group flex items-center justify-between">
  Bao-cao.pdf
  <ButtonUtility
    icon={<TrashIcon />}
    accessibleLabel="Xoá Bao-cao.pdf"
    className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
  />
</li>`

const ROW = `import FolderIcon from "@healing-icons/react/outline/folder"
import { Badge } from "@/components/ui/badge"
import { OneLine } from "@/lib/one-line"

<a href="/projects/marketing" className="flex items-center gap-md">
  <FolderIcon className="size-5 shrink-0" />
  <OneLine className="truncate">Website marketing 2026</OneLine>
  <Badge>12</Badge>
</a>`

const LINK = "text-brand-secondary underline underline-offset-2"
const LIST = "flex flex-col gap-xs pl-xl text-sm text-secondary"

export default function AccessibilityPage() {
  return (
    <DocsPage path="/docs/accessibility">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Accessibility</h1>
        <p className="text-md text-tertiary">
          Component dựng theo WCAG 2.2 mức AA. Trang này ghi phần nào đã có sẵn,
          phần nào bạn cần làm, và cách giữ giao diện rõ ở chế độ tương phản cao
          của Windows.
        </p>
        <PageActions />
      </header>

      <Section
        id="built-in"
        title="Có sẵn trong component"
        note="Mỗi lần đổi code, máy kiểm lại trên mọi trang docs: axe, vòng focus, năm bề rộng màn hình, tương phản cao."
      >
        <PropsTable
          caption="Việc component đã lo"
          rows={BUILT_IN.map(([name, what]) => [name, what, ""] as const)}
          heads={["Việc", "Có sẵn"]}
          prose
        />
        <p className="text-sm text-tertiary">
          Đổi câu đọc sang tiếng Việt, tiếng Nhật: trang{" "}
          <Link href="/docs/language" className={LINK}>
            Language
          </Link>
          .
        </p>
      </Section>

      <Section
        id="yours"
        title="Phần của bạn"
        note="Component không biết nội dung của bạn, nên vài việc chỉ bạn làm được."
      >
        <ul className={`${LIST} list-disc`}>
          <li>
            Đặt tên: <C>accessibleLabel</C> cho nút chỉ có icon, <C>alt</C> cho
            ảnh mang nội dung, <C>Label</C> cho ô nhập. Placeholder không thay
            được nhãn.
          </li>
          <li>
            Chọn cấp tiêu đề cho Card, Chart card (<C>level</C>), Accordion (
            <C>headingLevel</C>) theo đúng thứ tự h1, h2, h3 của trang.
          </li>
          <li>Báo trạng thái bằng chữ hoặc icon, không chỉ bằng màu.</li>
          <li>
            Ghi <C>lang</C> trên thẻ html và đặt tiêu đề riêng cho từng trang.
          </li>
          <li>
            Xoá hoặc ẩn phần tử đang focus thì đưa focus tới chỗ kế tiếp, đừng
            để người dùng bàn phím rơi về đầu trang.
          </li>
        </ul>
      </Section>

      <Section
        id="long-text"
        title="Chữ dài, bản dịch"
        note="Tên người, địa chỉ email, bản dịch tiếng Việt thường dài hơn chữ mẫu. Mọi component đã thử với một câu dài và một từ dài không ngắt được, trong khung 240 px và màn hình 320 px."
      >
        <PropsTable
          caption="Component làm gì khi hết chỗ"
          rows={LONG_TEXT.map(([name, what]) => [name, what, ""] as const)}
          heads={["Phần", "Khi hết chỗ"]}
          prose
        />
        <p className="text-sm text-secondary">
          Hàng flex bạn tự ghép: chữ đặt thẳng trong hàng thì không hẹp lại được
          và không có dấu ba chấm. Bọc bằng <C>OneLine</C> kèm class{" "}
          <C>truncate</C> thì có cả hai, và rê chuột đọc được đủ. Muốn chữ xuống
          dòng thì bọc bằng thẻ <C>span</C> có class <C>min-w-0</C>.
        </p>
        <PackageCommand command="shadcn@latest add @healing/one-line" />
        <CodeBlock code={ROW} />
        <p className="text-sm text-secondary">
          Rê chuột không có trên điện thoại, và Badge, Status badge không có
          phần này vì một trang thường có hàng trăm cái. Tên có thể dài thì cho
          đọc đủ ở chỗ khác, ví dụ trang chi tiết hoặc{" "}
          <Link href="/docs/components/popover" className={LINK}>
            Popover
          </Link>
          . Thử giao diện với tên dài nhất có trong dữ liệu thật.
        </p>
      </Section>

      <Section
        id="touch"
        title="Màn cảm ứng"
        note="Mọi component đã thử lại bằng chạm. Phần bạn tự ghép thì theo bảng dưới."
      >
        <PropsTable
          caption="Việc cần nhớ trên màn cảm ứng"
          rows={TOUCH.map(([name, what]) => [name, what, ""] as const)}
          heads={["Phần", "Cách làm"]}
          prose
        />
        <CodeBlock code={REVEAL} />
        <p className="text-sm text-secondary">
          Cách thử: mở DevTools của Chrome, bật thanh thiết bị rồi chọn một điện
          thoại. Với Playwright, tạo trang bằng{" "}
          <C>{"hasTouch: true, isMobile: true"}</C> và dùng <C>tap()</C> thay{" "}
          <C>click()</C>. Lần cuối nên cầm điện thoại thật.
        </p>
      </Section>

      <Section
        id="high-contrast"
        title="Tương phản cao (Windows high contrast)"
        note="Người dùng bật Contrast themes thì Windows thay mọi màu chữ, nền, viền bằng vài màu họ đã chọn, bỏ bóng đổ và gradient."
      >
        <p className="text-sm text-secondary">
          Component cài từ @healing không cần làm gì thêm. Component bạn tự viết
          bằng token cũng tự đúng phần lớn: <C>inset-ring</C>, <C>ring</C>,{" "}
          <C>shadow-focus-ring</C>, <C>bg-*-hover</C> và <C>opacity-50</C> của
          phần tử bị khoá đã có bản cho chế độ này. Khung hoặc trạng thái chỉ
          khác nhau ở màu nền thì thêm một class:
        </p>
        <PropsTable
          caption="Class cho chế độ tương phản cao"
          rows={CLASSES.map(([name, what]) => [name, what, ""] as const)}
          heads={["Class", "Dùng khi"]}
        />
        <HighContrastDemo />
        <CodeBlock code={OPTION} />
        <h3 className="text-md font-semibold">Cách thử</h3>
        <ul className={`${LIST} list-disc`}>
          <li>
            Chrome, Edge: mở DevTools, tab Rendering, chọn forced-colors:
            active.
          </li>
          <li>Windows: Alt trái + Shift trái + Print Screen.</li>
          <li>
            Playwright: <C>{'page.emulateMedia({ forcedColors: "active" })'}</C>
            .
          </li>
        </ul>
      </Section>

      <Section
        id="before-release"
        title="Kiểm tra trước khi phát hành"
        note="Máy chỉ tìm được một phần lỗi. Sáu việc sau làm bằng tay, ở từng luồng chính."
      >
        <ol className={`${LIST} list-decimal`}>
          <li>Cất chuột, đi hết trang bằng Tab, Enter, Esc và phím mũi tên.</li>
          <li>Phóng to trình duyệt 400%.</li>
          <li>Đi lại các bước đó trên điện thoại, bằng ngón tay.</li>
          <li>Bật giảm chuyển động, xem lại các bước vừa đi.</li>
          <li>Bật tương phản cao, xem lại lần nữa.</li>
          <li>Nghe trang bằng VoiceOver (macOS, iOS), NVDA hoặc TalkBack.</li>
        </ol>
      </Section>
    </DocsPage>
  )
}
