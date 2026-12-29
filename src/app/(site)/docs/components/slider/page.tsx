import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { SLIDER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Field, FieldDescription, FieldLabel } from "@/registry/healing/ui/field"
import { Slider, type SliderTone } from "@/registry/healing/ui/slider"

export const metadata = docMetadata("/docs/components/slider")

const PROPS = [
  ["value / defaultValue", "số (một núm) hoặc mảng hai số (khoảng, hai núm); mảng rỗng là cả dải từ min tới max", "min"],
  ["onValueChange, onValueCommitted", "như Base UI Slider: một núm nhận số, hai núm nhận mảng hai số", ""],
  ["min, max, step, largeStep", "dải và bước; largeStep cho PageUp, PageDown, Shift + mũi tên. max không lớn hơn min (chưa có dữ liệu, mọi món cùng giá) thì thanh khoá, núm ở đầu rãnh", "0, 100, 1, 10"],
  ["size", "sm (rãnh 4, núm 16) · md (rãnh 8, núm 24)", "sm"],
  ["tone", "brand · neutral · overlay (trắng, trên ảnh hoặc video nền tối)", "brand"],
  ["orientation", "horizontal (rộng hết khung) · vertical (giá trị tăng từ dưới lên, cao 160, đổi bằng className, ví dụ h-64)", "horizontal"],
  ["dir", "ltr · rtl: chiều riêng của thanh. Để trống thì theo trang; đặt ltr cho thanh tua, âm lượng trong trang viết từ phải sang trái", "theo trang"],
  ["thumbStyle", "ring (viền 2) · dot (chấm giữa)", "ring"],
  ["valueLabel", "none · bottom (chữ dưới núm; thanh dọc: bên cạnh núm) · top-floating (bong bóng trên núm; thanh dọc: phía còn lại)", "none"],
  ["ticks", "true: 5 vạch 0, 25, 50, 75, 100%; số: số vạch", "false"],
  ["aria-label, aria-labelledby", "tên của núm; có hai núm thì là tên của cả nhóm", "nhãn của Field"],
  ["thumbLabels", "tên từng núm khi có hai núm", "tên của nhóm"],
  ["getValueText", "chữ đọc cho giá trị (aria-valuetext)", "số đã định dạng; hai núm chưa có tên riêng thì kèm range start, range end"],
  ["formatValueLabel", "chữ hiện của nhãn giá trị (valueLabel bottom, top-floating)", "số đã định dạng"],
  ["format, locale", "Intl.NumberFormat cho số hiển thị và đọc", "locale theo LabelsProvider, rồi en-US"],
  ["disabled, name", "như Base UI Slider", ""],
] as const

const CODE = `import { Slider } from "@/components/ui/slider"

<Slider defaultValue={50} aria-label="Âm lượng" />
<Slider
  defaultValue={[25, 75]}
  thumbLabels={["Giá thấp nhất", "Giá cao nhất"]}
/>`

const COMPOSITION = `Slider (Base UI Slider.Root)
└── control (vùng bấm, kéo)
    └── track (rãnh)
        ├── vạch chia (ticks, tuỳ chọn)
        ├── indicator (đoạn tô)
        └── thumb × 1 hoặc 2 (mỗi núm một input type="range", role slider)
            └── nhãn giá trị (valueLabel bottom hoặc top-floating)`

const COMPARE: readonly ComparisonItem[] = [
  ["slider", "chỉnh theo cảm nhận, vị trí tương đối quan trọng hơn con số (âm lượng, độ sáng, khoảng giá)."],
  ["number-input", "cần con số chính xác."],
  ["segmented-control", "2 đến 5 lựa chọn có tên."],
  ["progress", "chỉ hiển thị tiến độ, không kéo được."],
]

const TONES: readonly SliderTone[] = ["brand", "neutral"]

const CHANNELS = [
  ["Giọng", 70],
  ["Nhạc", 35],
  ["Trống", 50],
] as const

export default function SliderPage() {
  return (
    <ComponentDoc
      slug="slider"
      status="Stable"
      figmaNodeId="1086-534"
      description={
        <p>
          Thanh trượt chọn một giá trị hoặc một khoảng giá trị trong dải liên tục, khi vị trí tương đối quan trọng hơn con số chính xác: âm
          lượng, độ sáng, thu phóng, khoảng giá.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Mỗi núm là một input type=&quot;range&quot; (role slider) có aria-valuenow, aria-valuemin, aria-valuemax; aria-valuetext lấy từ getValueText hoặc số đã định dạng.</li>
          <li>Phím: ← → (và ↑ ↓) một bước; PageUp, PageDown và Shift + mũi tên 10 bước (largeStep); Home, End về min, max.</li>
          <li>Tên: bọc trong Field (FieldLabel nối tên cho núm) hoặc aria-label. Hai núm: thumbLabels đặt tên riêng từng núm (&quot;Giá thấp nhất&quot;, &quot;Giá cao nhất&quot;).</li>
          <li>Thanh dọc báo aria-orientation=&quot;vertical&quot;; ↑ là tăng, ↓ là giảm. Trên màn cảm ứng, vuốt dọc trên thanh là kéo núm, trang không cuộn theo.</li>
          <li>Bấm vào rãnh để nhảy tới vị trí, không bắt buộc kéo (WCAG 2.5.7). Núm sm 16 px có vùng chạm đệm tới 24 px (2.5.8).</li>
          <li>Nhãn giá trị trên núm là aria-hidden vì đã có aria-valuetext. tone overlay chỉ đặt trên nền tối đủ tương phản 3:1.</li>
        </>
      }
      comparison={<ComparisonList current="slider" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="field" title="Trong Field" note="FieldLabel nối tên cho núm; FieldDescription là gợi ý.">
            <Field className="w-full max-w-(--width-sm)">
              <FieldLabel>Âm lượng</FieldLabel>
              <Slider defaultValue={60} />
              <FieldDescription>Áp dụng cho mọi cuộc gọi.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="range" title="Khoảng (hai núm)" note="value là mảng hai số; thumbLabels đặt tên từng núm.">
            <div className="w-full max-w-(--width-sm)">
              <Slider
                defaultValue={[0.25, 0.75]}
                thumbLabels={["Giá thấp nhất", "Giá cao nhất"]}
                valueLabel="bottom"
                format={{ style: "percent", maximumFractionDigits: 0 }}
                min={0}
                max={1}
                step={0.01}
              />
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm: rãnh 4, núm 16. md: rãnh 8, núm 24.">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-3xl">
              <Slider size="sm" defaultValue={50} aria-label="Độ sáng, cỡ sm" />
              <Slider size="md" defaultValue={50} aria-label="Độ sáng, cỡ md" />
            </div>
          </Section>

          <Section level={3} id="thumb-style" title="Hình núm" note="thumbStyle ring (viền 2, mặc định) hoặc dot (chấm giữa).">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-3xl">
              {TONES.map((tone) => (
                <div key={tone} className="flex flex-col gap-3xl">
                  <Slider tone={tone} thumbStyle="ring" size="md" defaultValue={40} aria-label={`Thu phóng, ${tone} ring`} />
                  <Slider tone={tone} thumbStyle="dot" size="md" defaultValue={[20, 60]} thumbLabels={[`Từ, ${tone} dot`, `Đến, ${tone} dot`]} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="value-label" title="Nhãn giá trị" note="valueLabel bottom (chữ dưới núm) hoặc top-floating (bong bóng trên núm).">
            <div className="flex w-full max-w-(--width-sm) flex-col gap-3xl">
              <Slider valueLabel="bottom" defaultValue={30} aria-label="Độ mờ, nhãn dưới" />
              <Slider valueLabel="top-floating" size="md" defaultValue={70} aria-label="Độ mờ, bong bóng" />
            </div>
          </Section>

          <Section level={3} id="vertical" title="Thanh dọc" note="orientation vertical, khi bề ngang hẹp hoặc chiều dọc có nghĩa: âm lượng từng kênh, nhiệt độ, độ cao. Cao 160, đổi bằng className, ví dụ h-64.">
            <div className="flex flex-wrap items-start justify-center gap-6xl">
              <div role="group" aria-label="Âm lượng từng kênh" className="flex gap-4xl">
                {CHANNELS.map(([name, value]) => (
                  <Field key={name} className="w-auto items-center">
                    <Slider orientation="vertical" defaultValue={value} />
                    <FieldLabel>{name}</FieldLabel>
                  </Field>
                ))}
              </div>
              <Slider
                orientation="vertical"
                size="md"
                valueLabel="bottom"
                ticks={8}
                min={16}
                max={30}
                defaultValue={22}
                format={{ style: "unit", unit: "celsius" }}
                aria-label="Nhiệt độ phòng"
              />
            </div>
          </Section>

          <Section level={3} id="ticks" title="Vạch chia" note="ticks: 5 vạch cho thang có bước 25; vạch nằm dưới đoạn tô.">
            <div className="w-full max-w-(--width-sm)">
              <Slider ticks step={25} size="md" defaultValue={50} aria-label="Mức nén ảnh" />
            </div>
          </Section>

          <Section level={3} id="overlay" title="Overlay" note="tone overlay: rãnh trắng 30%, núm trắng, không đổi theo giao diện sáng, tối; chỉ đặt trên ảnh hoặc video nền tối.">
            <div className="w-full max-w-(--width-sm) rounded-xl bg-(--color-bg-primary-solid) p-3xl">
              <Slider tone="overlay" defaultValue={35} aria-label="Tua video" />
            </div>
          </Section>

          <Section level={3} id="disabled" title="Disabled" note="Đoạn tô mờ 50%, núm giữ màu (Figma isDisabled).">
            <div className="w-full max-w-(--width-sm)">
              <Slider disabled defaultValue={40} aria-label="Âm lượng (đã khoá)" />
            </div>
          </Section>
        </>
      }
      api={[{ name: "Slider", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn nhận value luôn là mảng; Healing nhận số cho một núm và mảng cho khoảng (Base UI cũng nhận cả hai).</li>
          <li>Thêm size, tone, thumbStyle, valueLabel, ticks, thumbLabels theo Figma.</li>
          <li>Prop dir cho thanh có chiều riêng: thanh tua trong trang viết từ phải sang trái đặt ltr, cả hình, phím mũi tên và thao tác kéo cùng theo.</li>
          <li>Tâm núm nằm đúng vị trí giá trị như Figma, nên ở hai đầu núm nhô ra ngoài rãnh nửa núm (8 hoặc 12 px); shadcn giữ núm trong rãnh. Khung chứa cắt phần tràn thì truyền {"thumbAlignment=\"edge\""}.</li>
        </>
      }
      shadcnMap={SLIDER_SHADCN_MAP}
      figmaDiff={
        <>
          <li>mode single, range suy ra từ value (số hoặc mảng), không là prop riêng.</li>
          <li>Property style của Figma thành thumbStyle; label (vị trí nhãn giá trị) thành valueLabel để không nhầm với nhãn trường.</li>
          <li>isDisabled là disabled; showTicks là ticks (thêm cách đặt số vạch).</li>
          <li>Thanh dọc là set riêng Slider (vertical) trong Figma; code là một component, đổi bằng orientation.</li>
          <li>Slider field (18752:600), ô số kiêm thanh trượt cho panel thuộc tính, là component riêng SliderField.</li>
        </>
      }
    />
  )
}
