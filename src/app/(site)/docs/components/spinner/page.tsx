import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SPINNER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Badge } from "@/registry/healing/ui/badge"
import { Button } from "@/registry/healing/ui/button"
import { Spinner } from "@/registry/healing/ui/spinner"

export const metadata = docMetadata("/docs/components/spinner")

const VARIANTS = ["line-simple", "line-spinner", "dot-circle"] as const
const SIZES = ["sm", "md", "lg", "xl"] as const

const PROPS = [
  ["variant", "line-simple · line-spinner · dot-circle (Figma: trục style)", "line-simple"],
  ["size", "inline (1em, theo màu chữ) · sm · md · lg · xl: vòng 32, 48, 56, 64 px", "sm"],
  ["children", "ReactNode: nhãn dưới vòng, cũng là tên đọc (không dùng với inline)", "không có"],
  ["aria-label", "string: tên đọc khi không có nhãn", '"Loading"'],
] as const

const CODE = `import { Spinner } from "@/components/ui/spinner"

<Spinner />
<Spinner size="lg">Đang tải dữ liệu</Spinner>
<Spinner variant="dot-circle" size="md" />
<Spinner size="inline" aria-label="Đang đồng bộ" />`

const COMPARE: readonly ComparisonItem[] = [
  ["spinner", "chờ không biết bao lâu (tải trang, tải khối nội dung)."],
  ["skeleton", "đã biết bố cục nội dung sắp hiện: khung xám giữ chỗ, đỡ nhảy trang."],
  ["progress", "biết phần trăm (tải tệp lên, các bước xử lý)."],
  ["button", "nút đang xử lý: dùng prop loading của Button, không tự đặt Spinner vào nút."],
]

export default function SpinnerPage() {
  return (
    <ComponentDoc
      slug="spinner"
      status="Stable"
      figmaNodeId="1192-610"
      description={
        <p>
          Chỉ báo đang tải khi chưa biết phải chờ bao lâu. Có ba kiểu, bốn cỡ cho vùng nội dung và cỡ
          inline đặt trong dòng chữ, badge, nút.
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
            role=&quot;status&quot;: trình đọc màn hình báo khi Spinner xuất hiện. Tên đọc là nhãn
            (children) hoặc aria-label, mặc định &quot;Loading&quot;; hình vòng là aria-hidden.
          </li>
          <li>
            Vùng đang tải đặt aria-busy=&quot;true&quot; cho tới khi nội dung xong (xem ví dụ Vùng nội
            dung đang tải).
          </li>
          <li>
            Bật giảm chuyển động (prefers-reduced-motion): vòng quay chậm lại 3 giây một vòng, không đứng
            yên, để không trông như bị treo.
          </li>
          <li>
            Trong Button, Icon button: chỉ có hình (không role), tên đọc là loadingLabel của nút, nên không
            bị đọc hai lần.
          </li>
        </>
      }
      comparison={<ComparisonList current="spinner" items={COMPARE} />}
      examples={
        <>
          <Section
            level={3}
            id="variant"
            title="Variant"
            note="line-simple (mặc định): cung trên rãnh; line-spinner: cung dài, không rãnh; dot-circle: vòng mờ dần."
          >
            <div className="flex flex-wrap items-end gap-5xl">
              {VARIANTS.map((v) => (
                <div key={v} className="flex flex-col items-center gap-md">
                  <Spinner variant={v} size="md" />
                  <code className="font-mono text-sm text-tertiary">{v}</code>
                </div>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="size"
            title="Size"
            note="sm, md, lg, xl: vòng 32, 48, 56, 64 px, nét 4, 6, 6, 8 px."
          >
            <div className="flex flex-col gap-3xl">
              {VARIANTS.map((v) => (
                <div key={v} className="flex flex-wrap items-center gap-4xl">
                  {SIZES.map((s) => (
                    <Spinner key={s} variant={v} size={s} aria-label={`Loading, ${v} ${s}`} />
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="label"
            title="Có nhãn"
            note="Truyền children là hiện nhãn dưới vòng: sm, md chữ Text sm; lg, xl chữ Text lg; tối đa 320 px."
          >
            <div className="flex flex-wrap items-end gap-5xl">
              {SIZES.map((s) => (
                <Spinner key={s} size={s}>
                  Loading...
                </Spinner>
              ))}
            </div>
          </Section>

          <Section
            level={3}
            id="inline"
            title="Inline"
            note="size=&quot;inline&quot;: cao 1em, cung và rãnh theo màu chữ (rãnh mờ 30%), như icon loading trong Button."
          >
            <div className="flex flex-col gap-lg text-sm text-secondary">
              <p className="flex items-center gap-sm">
                <Spinner size="inline" aria-label="Đang đồng bộ" />
                Đang đồng bộ 12 tệp
              </p>
              <p className="flex items-center gap-sm text-md text-brand-secondary">
                <Spinner size="inline" variant="line-spinner" aria-label="Đang lưu" />
                Đang lưu bản nháp
              </p>
              <div className="flex flex-wrap items-center gap-md">
                <Badge color="brand">
                  <Spinner size="inline" aria-label="Đang xử lý" />
                  Processing
                </Badge>
                <Badge color="gray" type="outline-pill">
                  <Spinner size="inline" aria-label="Đang tải lên" />
                  Uploading
                </Badge>
              </div>
            </div>
          </Section>

          <Section
            level={3}
            id="button"
            title="Trong Button"
            note="Dùng prop loading: nút có sẵn Spinner inline, aria-busy, chặn bấm, giữ focus."
          >
            <div className="flex flex-wrap items-center gap-lg">
              <Button loading>Save changes</Button>
              <Button hierarchy="secondary" loading loadingLabel="Saving...">
                Save
              </Button>
              <Button hierarchy="primary" tone="danger" loading loadingLabel="Deleting...">
                Delete
              </Button>
            </div>
          </Section>

          <Section
            level={3}
            id="busy"
            title="Vùng nội dung đang tải"
            note="Khung chứa đặt aria-busy=&quot;true&quot;; Spinner đặt giữa vùng."
          >
            <div
              aria-busy="true"
              className="flex h-48 items-center justify-center rounded-xl bg-secondary inset-ring inset-ring-(--color-border-secondary)"
            >
              <Spinner size="lg">Đang tải danh sách</Spinner>
            </div>
          </Section>
        </>
      }
      api={[{ name: "Spinner", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            Hình vẽ theo Figma (rãnh và cung, hai vòng tròn) thay cho icon Lucide; có ba kiểu qua prop
            variant thay vì sửa file component.
          </li>
          <li>
            Có prop size (sm đến xl theo Figma, thêm inline cho chữ, badge, nút); vẫn nhận class size-*.
          </li>
          <li>
            Có nhãn tuỳ chọn (children). role=&quot;status&quot; đặt trên thẻ span bọc ngoài, không đặt
            trên svg.
          </li>
          <li>Giảm chuyển động: quay chậm lại thay vì giữ tốc độ cũ.</li>
        </>
      }
      shadcnMap={SPINNER_SHADCN_MAP}
      figmaDiff={
        <>
          <li>
            Trục <code className="font-mono">style</code> thành <code className="font-mono">variant</code>{" "}
            (style trùng thuộc tính React); <code className="font-mono">showDescription</code>,{" "}
            <code className="font-mono">label</code> thành children.
          </li>
          <li>
            Button loading icon (8993:429278) không thành component riêng: là Spinner size inline trong
            Button, Icon button.
          </li>
          <li>Size xl: vòng vừa khít 64 px (Figma lố khung 1 px vì nét 8 căn giữa).</li>
        </>
      }
    />
  )
}
