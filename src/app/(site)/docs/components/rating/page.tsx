import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { RatingFieldDemo } from "@/components/RatingDemos"
import { docMetadata } from "@/lib/page-metadata"
import { RATING_SHADCN_MAP } from "@/lib/shadcn-map"
import { Rating, RatingInput, RatingScale } from "@/registry/healing/ui/rating"

export const metadata = docMetadata("/docs/components/rating")

const RATING_PROPS = [
  ["value", "điểm, có thể lẻ (4.3); phần lẻ tô theo phần trăm (bắt buộc)", ""],
  ["max", "số sao", "5"],
  ["size", "sm · md · lg: sao 16, 20, 24 px", "sm"],
  ["type", "stars (hàng sao) · compact (một sao + điểm + số lượt)", "stars"],
  ["tone", "default (sao fg-rating) · neutral (sao fg-primary)", "default"],
  ["showValue", "hiện điểm dạng chữ", "true"],
  ["count", "số lượt đánh giá, hiện \"(128)\"", ""],
  ["label", "câu đọc thay mặc định \"Rated 4.5 out of 5, 128 reviews\"", ""],
  ["locale", "định dạng số (Intl.NumberFormat)", "theo LabelsProvider, rồi en-US"],
] as const

const INPUT_PROPS = [
  ["value, defaultValue", "0 đến max; 0 là chưa chấm", "0"],
  ["onValueChange", "(value: number) => void", ""],
  ["max", "số sao", "5"],
  ["size", "sm · md · lg: sao 16, 20, 24 px; vùng bấm mỗi sao 20, 24, 28 px", "md"],
  ["invalid", "sao rỗng viền border-error, aria-invalid", "false"],
  ["disabled, readOnly", "như Base UI RadioGroup; disabled mờ 50%", "false"],
  ["name, required", "trong form: gửi số sao; bắt buộc chấm", ""],
  ["getItemLabel", "tên từng sao", "n => `${n} sao`"],
  ["aria-label", "tên nhóm khi không dùng Field + FieldLabel", ""],
] as const

const SCALE_PROPS = [
  ["options", "[{ value, label, caption }] · { from, to } (thang số) · \"faces\" (5 mặt cảm xúc)", "{ from: 0, to: 10 }"],
  ["size", "xs · sm · md: ô 28, 40, 48 px", "xs"],
  ["labelStart, labelEnd", "chữ hai đầu thang, nối vào nhóm bằng aria-describedby", ""],
  ["showCaptions", "chữ dưới từng ô (nên bật với mặt cảm xúc)", "false"],
  ["value, defaultValue, onValueChange", "như Base UI RadioGroup (chuỗi)", ""],
  ["invalid, disabled", "viền lỗi; khoá mờ 50%", "false"],
] as const

const CODE = `import { Rating, RatingInput } from "@/components/ui/rating"

<Rating value={4.3} count={2184} size="md" />
<Rating value={4.5} type="compact" count={128} />
<RatingInput aria-label="Chấm sản phẩm" defaultValue={4} />`

const COMPOSITION = `Rating (role="img", aria-label đọc cả câu)
├── hàng sao: lớp rỗng + lớp tô cắt theo phần trăm (type stars) · một sao (compact)
├── điểm (showValue)
└── số lượt (count)

RatingInput (Base UI RadioGroup, role="radiogroup")
└── max × sao (Radio, tên "1 sao"…)

RatingScale (role="radiogroup")
├── các ô (Radio): số hoặc mặt cảm xúc (+ caption)
└── labelStart · labelEnd (aria-describedby)

Rating field = Field
├── FieldLabel
├── RatingInput + chữ diễn giải (aria-live)
└── FieldDescription · FieldError`

const COMPARE: readonly ComparisonItem[] = [
  ["rating", "hiển thị điểm trung bình bằng sao (Rating) hoặc cho người dùng chấm 1 đến 5 sao (RatingInput)."],
  ["radio-group", "chọn một trong vài lựa chọn có chữ; RatingInput là radio group dạng sao."],
  ["slider", "chọn giá trị liên tục trên thang dài; dùng khi cần nhiều hơn 11 mức. Thang NPS, Likert, mặt cảm xúc: RatingScale."],
]

export default function RatingPage() {
  return (
    <ComponentDoc
      slug="rating"
      status="Stable"
      figmaNodeId="16521-35559"
      description={
        <p>
          Hiển thị điểm đánh giá bằng sao, đọc được giá trị lẻ (Rating), hoặc cho người dùng chấm từ 1 đến 5 sao
          (RatingInput). Điểm luôn có dạng chữ để không chỉ dựa vào hình sao.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Rating: role=&quot;img&quot; với aria-label là câu đầy đủ (&quot;Rated 4.3 out of 5, 2,184 reviews&quot;); sao ẩn với trình đọc.</li>
          <li>RatingInput: role=&quot;radiogroup&quot;, mỗi sao là radio tên &quot;1 sao&quot;…; mũi tên đổi giá trị, Tab vào nhóm một lần; vòng focus quanh cả nhóm.</li>
          <li>Giá trị không chỉ báo bằng màu: sao đặc và rỗng khác nhau; invalid có aria-invalid, viền sao đỏ và dòng lỗi có chữ.</li>
          <li>Vùng bấm mỗi sao: md 24 px, lg 28 px (WCAG 2.5.8). sm 20 px chỉ dùng trong bảng dày trên desktop.</li>
        </>
      }
      comparison={<ComparisonList current="rating" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="display" title="Rating" note="Figma Rating type stars: sao rỗng nền bg-quaternary viền 1 px fg-quaternary, sao tô fg-rating; điểm Text Semibold text-primary, số lượt text-tertiary. Giá trị lẻ tô theo phần trăm (Figma đặt bằng padding lớp Stars).">
            <div className="flex flex-col gap-lg">
              <Rating value={4.5} />
              <Rating value={4.3} count={2184} size="md" />
              <Rating value={3.5} count={56} size="lg" />
            </div>
          </Section>

          <Section level={3} id="compact" title="Compact và tone" note="type compact: một sao + điểm + số lượt cho thẻ, danh sách hẹp. tone neutral: sao fg-primary cho trang đơn sắc, lời chứng thực.">
            <div className="flex flex-wrap items-center gap-3xl">
              <Rating value={4.5} type="compact" count={128} />
              <Rating value={4.5} type="compact" count={128} size="md" />
              <Rating value={5} tone="neutral" size="md" showValue={false} label="Rated 5 out of 5" />
              <Rating value={4.5} type="compact" tone="neutral" />
            </div>
          </Section>

          <Section level={3} id="input" title="RatingInput" note="Figma Rating input: sao cách 4 px, vùng bấm mỗi sao là sao + 2 px mỗi bên; rê chuột xem trước mức; disabled mờ 50%; invalid viền sao rỗng border-error.">
            <div className="flex flex-col gap-lg">
              <RatingInput aria-label="Rate this product (md)" defaultValue={3} />
              <RatingInput aria-label="Rate this product (lg)" defaultValue={4} size="lg" />
              <RatingInput aria-label="Rate this product (disabled)" defaultValue={2} disabled />
              <RatingInput aria-label="Rate this product (invalid)" invalid />
            </div>
          </Section>

          <Section level={3} id="scale" title="RatingScale" note="Figma Rating scale: ô viền border-primary bo 6 (xs), chữ Text Semibold text-secondary; chọn như Button primary (bg-brand-solid, viền gradient, bóng skeuomorphic); ô số cách 4 px, ô mặt cảm xúc cách 8 px; chữ hai đầu text-tertiary.">
            <div className="flex flex-col gap-3xl">
              <RatingScale aria-label="How likely are you to recommend Healing UI to a colleague?" labelStart="Not at all likely" labelEnd="Extremely likely" defaultValue="8" />
              <RatingScale aria-label="Agreement (sm)" size="sm" options={{ from: 1, to: 7 }} labelStart="Strongly disagree" labelEnd="Strongly agree" />
              <RatingScale aria-label="How was your experience today?" size="md" options="faces" showCaptions defaultValue="4" />
            </div>
          </Section>

          <Section level={3} id="field" title="Rating field" note="Figma Rating field: Field + RatingInput (size sm dùng sao 20, md dùng sao 24) + chữ diễn giải mức đã chọn (aria-live) + gợi ý; lỗi khi trường bắt buộc chưa chấm.">
            <div className="flex flex-wrap gap-4xl">
              <RatingFieldDemo />
              <RatingFieldDemo size="md" invalid />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Rating", rows: RATING_PROPS },
        { name: "RatingInput", rows: INPUT_PROPS },
        { name: "RatingScale", rows: SCALE_PROPS },
      ]}
      shadcnMap={RATING_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Rating. API theo Ant Rate, MUI Rating nhưng tách hiển thị (Rating, role img) và nhập (RatingInput, role radiogroup) vì khác vai trò ARIA.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Giá trị lẻ là prop value (Figma đặt bằng padding lớp Stars); số lượt là count kiểu số.</li>
          <li>RatingInput mặc định md (Figma mặc định sm): sm có vùng bấm 20 px, dưới 24 px của WCAG 2.5.8; Figma cũng ghi form và mobile dùng md trở lên.</li>
          <li>Rating field không thành component riêng: dựng bằng Field + RatingInput như các trường khác.</li>
          <li>RatingScale: slot options thành prop options (mảng, thang số from, to hoặc &quot;faces&quot;); mặt cảm xúc dùng icon Face* của @healing-icons, tên đọc theo caption.</li>
          <li>Thêm hiệu ứng rê chuột xem trước mức (Figma không vẽ trạng thái hover).</li>
        </>
      }
    />
  )
}
