import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { POPOVER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { Field, FieldLabel } from "@/registry/healing/ui/field"
import { Input } from "@/registry/healing/ui/input"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/healing/ui/popover"

export const metadata = docMetadata("/docs/components/popover")

const ROOT_PROPS = [
  ["open, defaultOpen, onOpenChange", "trạng thái mở (Base UI Popover.Root)", "đóng"],
  ["modal", "true: khoá cuộn và chặn bấm ra ngoài; mặc định không modal", "false"],
] as const
const TRIGGER_PROPS = [
  ["render", "nút mở, ví dụ render={<Button hierarchy=\"secondary\" />}", "button"],
  ["openOnHover, delay", "rê chuột cũng mở, sau delay ms; bấm, Enter, chạm vẫn mở. Dùng cho icon trợ giúp, vì Tooltip không mở được bằng chạm", "false, 300"],
] as const
const CONTENT_PROPS = [
  ["side", "top · right · bottom · left: cạnh mở ra so với nút; tự lật khi thiếu chỗ", "bottom"],
  ["align", "start · center · end", "center"],
  ["sideOffset, alignOffset", "khoảng cách tới nút (px)", "8 (có arrow: 12), 0"],
  ["positionMethod", "absolute · fixed: đặt fixed khi nút mở đứng yên theo màn hình (nút nổi), khung không rung lúc cuộn trang", "absolute"],
  ["arrow", "mũi tên chỉ về nút (Figma arrow); cạnh theo side", "false"],
  ["sticky", "true: trên dưới nút đều không đủ chỗ thì khung nằm đè lên nút để luôn trọn trong màn. Khung cao có thể hơn cả màn thì thêm className max-h-(--available-height) overflow-y-auto", "false"],
  ["initialFocus, finalFocus", "phần tử nhận focus khi mở, khi đóng (Base UI)", "phần tử đầu tiên, nút mở"],
] as const
const CLOSE_PROPS = [
  ["accessibleLabel", "tên đọc của nút X khi không có children", "\"Close\""],
  ["render, children", "có thì đóng bằng phần tử đó, ví dụ render={<Button hierarchy=\"secondary\" size=\"sm\" />}", "nút X 24 px"],
] as const
const SLOT_PROPS = [["children, className", "PopoverHeader: hàng tiêu đề và nút đóng · PopoverTitle · PopoverDescription · PopoverFooter: nút canh phải, cách 8 px", "không có"]] as const

const CODE = `import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

<Popover>
  <PopoverTrigger render={<Button hierarchy="secondary" />}>
    Chia sẻ
  </PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Chia sẻ bản thiết kế</PopoverTitle>
      <PopoverClose />
    </PopoverHeader>
    <PopoverDescription>
      Người có link xem được, không sửa được.
    </PopoverDescription>
    <PopoverFooter>
      <PopoverClose render={<Button hierarchy="secondary" size="sm" />}>
        Huỷ
      </PopoverClose>
      <Button size="sm">Chia sẻ</Button>
    </PopoverFooter>
  </PopoverContent>
</Popover>`

const COMPOSITION = `Popover (open, onOpenChange)
├── PopoverTrigger
└── PopoverContent (side, align, arrow)
    ├── PopoverHeader
    │   ├── PopoverTitle
    │   └── PopoverClose
    ├── PopoverDescription
    ├── (nội dung: Field, Input, danh sách…)
    └── PopoverFooter
        ├── PopoverClose render={<Button />}
        └── Button`

const COMPARE: readonly ComparisonItem[] = [
  ["popover", "nội dung phụ có tương tác (ô nhập, nút) nổi cạnh nút mở; bấm ra ngoài là đóng."],
  ["tooltip", "tên nút, phím tắt khi rê chuột hoặc focus; không có nút bên trong, màn cảm ứng không hiện."],
  ["dialog", "việc cần người dùng tập trung hoàn toàn; chặn phần còn lại của trang."],
  ["menu", "danh sách hành động hoặc lựa chọn, đi bằng mũi tên."],
]

function Basic({ arrow, side }: { arrow?: boolean; side?: "top" | "right" | "bottom" | "left" }) {
  return (
    <Popover>
      <PopoverTrigger render={<Button hierarchy="secondary" size="sm" />}>{side ? `side ${side}` : "Chia sẻ"}</PopoverTrigger>
      <PopoverContent arrow={arrow} side={side}>
        <PopoverHeader>
          <PopoverTitle>Chia sẻ bản thiết kế</PopoverTitle>
          <PopoverClose />
        </PopoverHeader>
        <PopoverDescription>Người có link xem được, không sửa được. Đổi quyền trong phần cài đặt dự án.</PopoverDescription>
        <PopoverFooter>
          <PopoverClose render={<Button hierarchy="secondary" size="sm" />}>Huỷ</PopoverClose>
          <Button size="sm">Chia sẻ</Button>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  )
}

export default function PopoverPage() {
  return (
    <ComponentDoc
      slug="popover"
      status="Stable"
      figmaNodeId="15676-183"
      description={
        <p>
          Lớp nổi gắn với nút mở, mở bằng bấm. Chứa thông tin hoặc thao tác phụ (ô nhập, nút); bấm ra ngoài hoặc Esc là
          đóng. Rộng 320 px, cao theo nội dung.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Base UI Popover: nút mở có aria-expanded, aria-controls; khung là dialog không modal, tên từ PopoverTitle, mô tả từ PopoverDescription.</li>
          <li>Mở thì focus vào phần tử đầu tiên trong khung; Esc hoặc bấm ra ngoài thì đóng và trả focus về nút mở. Mở bằng chạm thì focus vào chính khung, để bàn phím ảo không tự bật lên; mở bằng rê chuột (openOnHover) thì focus đứng yên.</li>
          <li>Nút X có tên &quot;Close&quot; (đổi bằng accessibleLabel), icon ẩn với trình đọc.</li>
          <li>Tab đi qua các phần tử trong khung; ra khỏi khung thì khung vẫn mở (không modal). Cần chặn: modal.</li>
          <li>Khung cao (biểu mẫu, bảng chọn) mở trên điện thoại: thêm sticky để nút ở chân khung không nằm dưới mép màn hình.</li>
          <li>Giảm chuyển động: không có hiệu ứng mở, đóng.</li>
        </>
      }
      comparison={<ComparisonList current="popover" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Tiêu đề, nút đóng, mô tả, chân có nút Huỷ (PopoverClose) và nút chính đặt cuối.">
            <Basic />
          </Section>

          <Section level={3} id="form" title="Có ô nhập" note="Figma slot content: Field, Input giữa mô tả và chân. Mở thì focus vào ô nhập.">
            <Popover>
              <PopoverTrigger render={<Button hierarchy="secondary" size="sm" />}>Đổi tên</PopoverTrigger>
              <PopoverContent align="start">
                <PopoverHeader>
                  <PopoverTitle>Đổi tên tệp</PopoverTitle>
                  <PopoverClose />
                </PopoverHeader>
                <Field>
                  <FieldLabel>Tên mới</FieldLabel>
                  <Input size="sm" defaultValue="Trang chủ v2" />
                </Field>
                <PopoverFooter>
                  <PopoverClose render={<Button hierarchy="secondary" size="sm" />}>Huỷ</PopoverClose>
                  <PopoverClose render={<Button size="sm" />}>Lưu</PopoverClose>
                </PopoverFooter>
              </PopoverContent>
            </Popover>
          </Section>

          <Section level={3} id="arrow" title="Mũi tên và cạnh" note="arrow: mũi tên chỉ về nút; side top · right · bottom · left. Thiếu chỗ thì tự lật sang cạnh đối diện.">
            <div className="flex flex-wrap items-center gap-md">
              <Basic arrow side="top" />
              <Basic arrow side="right" />
              <Basic arrow side="bottom" />
              <Basic arrow side="left" />
            </div>
          </Section>

          <Section level={3} id="info" title="Chỉ có thông tin" note="Không có chân: tắt bằng cách không đặt PopoverFooter (Figma showFooter).">
            <Popover>
              <PopoverTrigger render={<Button hierarchy="tertiary" size="sm" />}>Vì sao bị khoá?</PopoverTrigger>
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>Tệp đang bị khoá</PopoverTitle>
                  <PopoverClose />
                </PopoverHeader>
                <PopoverDescription>Một người khác đang chỉnh tệp này. Bạn sửa được khi họ đóng tệp.</PopoverDescription>
              </PopoverContent>
            </Popover>
          </Section>

          <Section level={3} id="hover" title="Rê chuột cũng mở" note="openOnHover: rê chuột, bấm, Enter hay chạm đều mở. Dùng cho lời giải thích ngắn; Tooltip không mở được bằng chạm. Icon trợ giúp cạnh nhãn: trang Tooltip, mục Help icon.">
            <Popover>
              <PopoverTrigger openOnHover render={<Button hierarchy="tertiary" size="sm" />}>Phí được tính thế nào?</PopoverTrigger>
              <PopoverContent side="top" className="w-70 gap-xxs">
                <PopoverTitle>Phí giao dịch</PopoverTitle>
                <PopoverDescription>1,1% giá trị đơn, tối thiểu 2.000 đồng.</PopoverDescription>
              </PopoverContent>
            </Popover>
          </Section>
        </>
      }
      api={[
        { name: "Popover", rows: ROOT_PROPS },
        { name: "PopoverTrigger", rows: TRIGGER_PROPS },
        { name: "PopoverContent", rows: CONTENT_PROPS },
        { name: "PopoverClose", rows: CLOSE_PROPS },
        { name: "PopoverHeader, PopoverTitle, PopoverDescription, PopoverFooter", rows: SLOT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>PopoverHeader là hàng tiêu đề và nút đóng; mô tả đặt sau header (shadcn: header bọc tiêu đề và mô tả). Lý do: Figma đặt nút X cùng hàng tiêu đề.</li>
          <li>Thêm PopoverClose (nút X sẵn, hoặc render nút khác), PopoverFooter, prop arrow theo Figma.</li>
          <li>Rộng 320 (shadcn 288), padding 12, các phần cách 10 px, shadow-lg, viền border-secondary.</li>
        </>
      }
      shadcnMap={POPOVER_SHADCN_MAP}
      figmaDiff={
        <>
          <li>showHeader, showClose, showContent, showFooter là có hay không đặt phần con tương ứng.</li>
          <li>arrow là boolean; cạnh của mũi tên theo side (Figma arrow top tương ứng side bottom).</li>
          <li>Tự lật cạnh khi thiếu chỗ trên màn hình.</li>
        </>
      }
    />
  )
}
