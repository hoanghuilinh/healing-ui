import Link from "next/link"

import { CodeBlock, InstallFirst, PropsTable, Section } from "@/components/DocSection"
import { DocsPage } from "@/components/DocsPage"
import { LabelsExplorer } from "@/components/LabelsExplorer"
import { LanguageDemo } from "@/components/LanguageDemo"
import { PackageCommand } from "@/components/PackageCommand"
import { PageActions } from "@/components/PageActions"
import { docMetadata } from "@/lib/page-metadata"
import { LabelsProvider } from "@/registry/healing/lib/labels"
import { LABELS_VI } from "@/registry/healing/lib/labels-vi"
import { FileUploadDropzone } from "@/registry/healing/ui/file-upload"
import { STATUS_BADGE_STATUSES, StatusBadge } from "@/registry/healing/ui/status-badge"

export const metadata = docMetadata("/docs/language")

const LAYOUT = `// app/layout.tsx
import { LabelsProvider } from "@/lib/labels"
import { LABELS_VI } from "@/lib/labels-vi"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>
        <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
          {children}
        </LabelsProvider>
      </body>
    </html>
  )
}`

const FEW = `import { FileUploadDropzone } from "@/components/ui/file-upload"
import { LabelsProvider } from "@/lib/labels"

// Khoá ngoài là tên component, khoá trong là tên chữ (bảng ở cuối trang).
<LabelsProvider labels={{ "file-upload": { action: "Chọn hợp đồng" } }}>
  <FileUploadDropzone />
</LabelsProvider>`

const LOCALE = `import { LabelsProvider } from "@/lib/labels"

// Chữ giữ tiếng Anh, số và ngày viết kiểu Việt Nam: 1.234.567,5 và 23/12/2026
export function VietnameseNumbers({ children }: { children: React.ReactNode }) {
  return <LabelsProvider locale="vi-VN">{children}</LabelsProvider>
}`

const ROUTES = `// app/[lang]/layout.tsx
import { LabelsProvider } from "@/lib/labels"
import { LABELS_JA } from "@/lib/labels-ja"
import { LABELS_VI } from "@/lib/labels-vi"

const LANGUAGES = {
  en: { locale: "en-US", labels: undefined },
  vi: { locale: "vi-VN", labels: LABELS_VI },
  ja: { locale: "ja-JP", labels: LABELS_JA },
}

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export default async function Layout({ params, children }: Props) {
  const { lang } = await params
  const { locale, labels } =
    LANGUAGES[lang as keyof typeof LANGUAGES] ?? LANGUAGES.en
  return (
    <html lang={lang}>
      <body>
        <LabelsProvider locale={locale} labels={labels}>
          {children}
        </LabelsProvider>
      </body>
    </html>
  )
}`

const PACK = `// lib/labels-fr.ts: chép lib/labels-vi.ts rồi dịch. Chữ chưa dịch thì hiện tiếng Anh.
"use client"

import type { LabelPack } from "@/lib/labels"

export const LABELS_FR = {
  alert: { close: "Fermer l'alerte" },
  "date-picker": {
    apply: "Appliquer",
    cancel: "Annuler",
    // Chữ ghép giá trị là một hàm: số nhiều, thứ tự từ do bạn quyết định.
    days: (count: number) => (count > 1 ? \`\${count} jours\` : \`\${count} jour\`),
  },
} satisfies LabelPack`

const OWN = `"use client"

import { useLabels, useLocale } from "@/lib/labels"

const LABELS = {
  title: "Your cart",
  items: (count: number) => (count === 1 ? "1 item" : \`\${count} items\`),
}

export function CartSummary({
  count,
  total,
}: {
  count: number
  total: number
}) {
  const labels = useLabels("cart-summary", LABELS)
  const locale = useLocale()
  return (
    <section aria-label={labels.title}>
      {labels.items(count)}, {new Intl.NumberFormat(locale).format(total)}
    </section>
  )
}

// Dịch: <LabelsProvider labels={{ "cart-summary": { title: "Giỏ hàng", items: (n: number) => \`\${n} món\` } }}>`

const SERVER_CHART = `import { BarList } from "@/components/ui/bar-list"
import { CHART_LABELS_VI } from "@/components/ui/chart-labels"

<BarList
  label="Nguồn truy cập"
  locale="vi-VN"
  labels={CHART_LABELS_VI}
  data={[
    { name: "Tìm kiếm", value: 12400 },
    { name: "Trực tiếp", value: 8100 },
  ]}
/>`

const ORDER = [
  ["1. Prop của component", 'action="Chọn ảnh", label="…", labels={{ … }}: thắng mọi nơi khác, chỉ cho một chỗ dùng.'],
  ["2. LabelsProvider gần nhất", "Đổi cho một vùng. Chữ không ghi thì lấy tiếp ở LabelsProvider bên ngoài."],
  ["3. Tiếng Anh trong component", "Luôn có, nên thiếu bản dịch không làm trống tên nút."],
] as const

const PROVIDER = [
  ["labels", "LABELS_VI · LABELS_JA · bộ chữ tự viết; ghép với LabelsProvider bên ngoài theo từng chữ", "tiếng Anh"],
  ["locale", "mã ngôn ngữ BCP 47 cho số, ngày, giờ: vi-VN, ja-JP, en-GB", "bên ngoài, rồi en-US"],
] as const

const SUPPORTED = `Intl.DateTimeFormat.supportedLocalesOf("km")`

const LATIN = `import { LabelsProvider } from "@/lib/labels"

// Tên tháng tiếng Ả Rập, chữ số 0 đến 9: 72% thay cho ٧٢٪
export function LatinDigits({ children }: { children: React.ReactNode }) {
  return <LabelsProvider locale="ar-EG-u-nu-latn">{children}</LabelsProvider>
}`

const HOOKS = [
  ["useLabels(component, defaults, own?)", "hook: chữ của một component theo thứ tự ưu tiên ở trên; own là prop labels của component", "object"],
  ["useLocale(own?)", "hook: mã ngôn ngữ đang dùng", "en-US"],
  ["LabelText", "component: một chữ trong Server Component, nơi không gọi được hook; component, name, args, children là chữ tiếng Anh", "chữ"],
  ["LabelDigits", "component: một số trong Server Component, viết bằng chữ số của ngôn ngữ đang dùng; children là số, hoặc chữ có số như 99+", "chữ"],
] as const

const DIGITS = [
  ["localeDigits(value, locale)", "Số bằng chữ số của ngôn ngữ, không tách hàng nghìn: 25 là ٢٥ (ar-EG), 1.5 là 1,5 (vi-VN).", ""],
  ["localePercent(value, locale)", "Phần trăm, value từ 0 đến 100: 72% (vi-VN), 72 % (de-DE), ٧٢٪ (ar-EG).", ""],
  ["localeSigned(value, locale)", "Số luôn có dấu: +5, +٥.", ""],
  ["plainDigits(text)", "Ngược lại: chữ số gõ từ bàn phím khác (٢٥, ۲۵, ２５) thành 25, dùng trước khi đọc số trong ô nhập.", ""],
] as const

const LINK = "text-brand-secondary underline underline-offset-2"

export default function LanguagePage() {
  return (
    <DocsPage path="/docs/language">
      <header className="flex max-w-prose flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Language</h1>
        <p className="text-md text-tertiary">
          Chữ có sẵn trong component (tên nút chỉ có icon, câu cho trình đọc màn hình, trạng thái trống, thông báo lỗi) mặc định là tiếng Anh. Đổi cả ứng dụng sang tiếng Việt, tiếng Nhật hoặc ngôn ngữ khác ở một nơi, kèm cách viết số, ngày, giờ.
        </p>
        <PageActions />
      </header>

      <Section
        id="try"
        title="Thử ngay"
        note="Chọn ngôn ngữ: chữ, tên đọc, số, ngày và thứ tự năm tháng của mọi component trong khung cùng đổi."
      >
        <LanguageDemo />
      </Section>

      <Section id="setup" title="Cài đặt" note="Component cài qua shadcn đã kèm lib/labels.tsx. Thêm bộ chữ cần dùng (tiếng Nhật: @healing/labels-ja), rồi bọc ứng dụng trong LabelsProvider.">
        <PackageCommand command="shadcn@latest add @healing/labels-vi" />
        <InstallFirst />
        <CodeBlock code={LAYOUT} />
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>Đặt lang trên thẻ html cùng ngôn ngữ, để trình đọc màn hình phát âm đúng.</li>
          <li>Bộ chữ là file trong dự án của bạn: câu nào không hợp giọng sản phẩm thì sửa thẳng.</li>
          <li>Layout vẫn là Server Component. Component dựng ở server cũng đổi theo, ví dụ Status badge:</li>
        </ul>
        <LabelsProvider labels={LABELS_VI}>
          <div className="flex flex-wrap gap-md">
            {STATUS_BADGE_STATUSES.map((status) => (
              <StatusBadge key={status} status={status} />
            ))}
          </div>
        </LabelsProvider>
      </Section>

      <Section id="priority" title="Thứ tự ưu tiên">
        <PropsTable caption="Thứ tự lấy chữ" rows={ORDER.map(([name, what]) => [name, what, ""] as const)} heads={["Chữ lấy từ", "Tác dụng"]} prose />
        <LabelsProvider locale="vi-VN" labels={LABELS_VI}>
          <FileUploadDropzone size="sm" action="Chọn ảnh" hint="Prop action, chữ sau theo LabelsProvider" />
          <FileUploadDropzone size="sm" hint="LabelsProvider tiếng Việt" />
        </LabelsProvider>
        <FileUploadDropzone size="sm" hint="Không có LabelsProvider" />
      </Section>

      <Section id="few" title="Đổi vài chữ" note="Lồng thêm một LabelsProvider và chỉ ghi chữ muốn đổi.">
        <CodeBlock code={FEW} />
        <p className="text-sm text-tertiary">
          Trong Server Component, ghi thẳng chữ như trên. Đừng trải bộ chữ ({"{ ...LABELS_VI }"}): bộ chữ là file &ldquo;use client&rdquo; nên trải ra ở server sẽ rỗng.
        </p>
      </Section>

      <Section id="locale" title="Chỉ đổi cách viết số, ngày">
        <CodeBlock code={LOCALE} />
        <p className="text-sm text-secondary">
          Số do component tự viết cũng theo locale: phần trăm của Progress, số trên Count badge, số bước, giờ phát. Ngôn ngữ có chữ số riêng (Ả Rập, Ba Tư, Bengal, Marathi) mà sản phẩm vẫn dùng 0 đến 9 thì thêm -u-nu-latn:
        </p>
        <CodeBlock code={LATIN} />
        <ul className="flex list-disc flex-col gap-xs pl-xl text-sm text-secondary">
          <li>Ô nhập ngày, giờ, số luôn viết 0 đến 9; gõ bằng chữ số khác vẫn nhận.</li>
          <li>Số nằm trong câu của bộ chữ tới dưới dạng số thường. Muốn viết theo ngôn ngữ thì đổi trong bộ chữ, bằng localeDigits ở cuối trang.</li>
        </ul>
        <p className="text-sm text-secondary">
          Chrome chỉ có dữ liệu của khoảng 60 ngôn ngữ. Với tiếng Khmer, Lào, Miến Điện, Nepal, Armenia, Georgia… thì tên tháng và chữ số trên Chrome về ngôn ngữ của trình duyệt. Hỏi trình duyệt bằng:
        </p>
        <CodeBlock code={SUPPORTED} />
        <p className="text-sm text-secondary">
          Mảng rỗng là không có dữ liệu, khi đó thêm{" "}
          <a href="https://formatjs.github.io/docs/polyfills/intl-datetimeformat/" className={LINK}>
            bản vá của FormatJS
          </a>
          .
        </p>
      </Section>

      <Section id="routes" title="Nhiều ngôn ngữ trong một ứng dụng" note="Chọn bộ chữ theo đường dẫn, cookie hoặc thư viện dịch đang dùng (next-intl, i18next): chỉ cần biết ngôn ngữ hiện tại.">
        <CodeBlock code={ROUTES} />
      </Section>

      <Section id="pack" title="Viết bộ chữ cho ngôn ngữ khác">
        <CodeBlock code={PACK} />
      </Section>

      <Section id="own" title="Dùng trong component của bạn" note="Component tự viết cũng nhận chữ từ LabelsProvider: đặt tên nhóm riêng, chữ tiếng Anh để ngay trong file.">
        <CodeBlock code={OWN} />
      </Section>

      <Section id="server-charts" title="Biểu đồ dựng ở server" note="Bar list, Category bar, Bullet, Heatmap, Treemap, Funnel, Sankey, Scatter, Radar, Activity gauge, Tracker và bản đồ chạy được trong Server Component nên không đọc được LabelsProvider. Truyền thẳng locale và labels.">
        <CodeBlock code={SERVER_CHART} />
        <p className="text-sm text-tertiary">
          Biểu đồ dùng Recharts (Area, Bar, Line, Combo, Donut, Histogram, Waterfall, Box plot, Candlestick) tự theo LabelsProvider. Xem thêm ở trang{" "}
          <Link href="/docs/components/chart" className={LINK}>
            Chart
          </Link>
          .
        </p>
      </Section>

      <Section id="strings" title="Bảng chữ" note="Mọi chữ có sẵn, đọc thẳng từ code. {tên} là giá trị ghép vào lúc chạy. Trang của từng component cũng có bảng này ở mục API Reference.">
        <LabelsExplorer />
      </Section>

      <Section id="api" title="API">
        <h3 className="font-mono text-md font-semibold">LabelsProvider</h3>
        <PropsTable caption="Props của LabelsProvider" rows={PROVIDER} />
        <h3 className="font-mono text-md font-semibold">lib/labels</h3>
        <PropsTable caption="Hook và component của lib/labels" rows={HOOKS} />
        <h3 className="font-mono text-md font-semibold">lib/digits</h3>
        <PropsTable caption="Hàm viết và đọc số của lib/digits" rows={DIGITS} heads={["Hàm", "Tác dụng"]} />
      </Section>
    </DocsPage>
  )
}
