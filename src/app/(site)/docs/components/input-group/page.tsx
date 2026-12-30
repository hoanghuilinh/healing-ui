import CircleQuestionIcon from "@healing-icons/react/outline/circle-question"
import CopyIcon from "@healing-icons/react/outline/copy"
import CreditCardIcon from "@healing-icons/react/outline/credit-card"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import GlobeIcon from "@healing-icons/react/outline/globe"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PaperPlaneIcon from "@healing-icons/react/outline/paper-plane"

import { ColorInputFieldDemo } from "@/components/ColorDemos"
import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { CounterDemo, CurrencyDemo, PasswordDemo, PhoneDemo, SearchDemo } from "@/components/InputGroupDemos"
import { SAMPLE } from "@/lib/color-samples"
import { docMetadata } from "@/lib/page-metadata"
import { INPUT_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { ColorInput } from "@/registry/healing/ui/color-input"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/healing/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/healing/ui/input-group"
import { Label } from "@/registry/healing/ui/label"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/registry/healing/ui/popover"

export const metadata = docMetadata("/docs/components/input-group")

const SIZES = ["xs", "sm", "md", "lg"] as const
const HEIGHT = { xs: 32, sm: 36, md: 40, lg: 44 } as const

const GROUP_PROPS = [
  ["size", "xs · sm · md · lg: cao 32, 36, 40, 44 như Input; truyền xuống ô, chữ, icon, nút", "md"],
  ["disabled", "boolean: khoá cả nhóm (ô, nút), aria-disabled, mờ 50%", "false"],
  ["className", "string: thêm class cho khung", "không có"],
] as const

const INPUT_PROPS = [
  ["type, value, defaultValue, placeholder…", "như Input (thẻ input của Base UI)", "không có"],
  ["aria-invalid", "boolean: viền, vòng focus màu lỗi và icon circle-warning cuối ô (trừ type password)", "false"],
  ["readOnly", "boolean: nền bg-secondary cho cả khung", "false"],
  ["disabled", "boolean: khoá riêng ô (cả khung mờ 50%); khoá cả nhóm dùng disabled ở InputGroup", "theo InputGroup"],
  ["htmlSize", "number: thuộc tính size của thẻ input", "không có"],
  ["onValueChange", "(value: string) => void: Base UI, gọi khi giá trị đổi", "không có"],
] as const

const TEXTAREA_PROPS = [
  ["aria-invalid", "boolean: viền, vòng focus màu lỗi cho cả khung", "false"],
  ["onValueChange", "(value: string) => void: Base UI, gọi khi giá trị đổi", "không có"],
  ["…", "mọi thuộc tính của thẻ textarea. Cùng chữ, padding, chiều cao tối thiểu như Textarea (theo size nhóm), cao dần theo chữ", "không có"],
] as const

const ADDON_PROPS = [
  ["align", "inline-start · inline-end · block-start · block-end: đầu, cuối, trên, dưới ô", "inline-start"],
  ["variant", "default · segment: segment có vạch ngăn với ô (Figma leading-text)", "default"],
] as const

const TEXT_PROPS = [["children", "chữ tiền tố, hậu tố, đơn vị; màu text-tertiary", "không có"]] as const

const BUTTON_PROPS = [
  ["variant", "inline: nằm trong ô, nhỏ hơn ô một bậc (đặt trong InputGroupAddon) · segment: dính cạnh phải, cao bằng ô (con trực tiếp của InputGroup)", "inline"],
  ["hierarchy", "như Button", "tertiary (inline), secondary (segment)"],
  ["icon + accessibleLabel", "có icon thì thành Icon button; accessibleLabel là tên đọc (bắt buộc)", "không có"],
  ["children, iconLeading, loading…", "như Button khi không có icon", "không có"],
] as const

const COLOR_INPUT_PROPS = [
  ["value, defaultValue, onValueChange", "mã \"#RRGGBB\"; chỉ gọi khi mã hợp lệ", SAMPLE.brand],
  ["size", "xs · sm · md · lg như InputGroup", "md"],
  ["alpha, swatches", "độ trong và màu đã lưu trong Color picker", "false"],
  ["invalid, onValidityChange", `lỗi từ ngoài; báo khi mã gõ sai hoặc đúng lại (rời ô, Enter). Mã sai thì form không gửi, FieldError để trống hiện câu có sẵn ("Enter a color code like ${SAMPLE.brand}")`, ""],
  ["disabled, readOnly", "tắt; chỉ đọc (ô màu không còn là nút bấm được, chữ vẫn chọn và chép được)", "false"],
  ["pickerLabel, pickerLabels", "tên nút ô màu (\"Open color picker\"), tên các phần trong picker", ""],
  ["ref", "ô gõ mã màu, để form đưa focus về khi báo lỗi", ""],
] as const

const CODE = `import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

<InputGroup>
  <InputGroupAddon>
    <MagnifierIcon />
  </InputGroupAddon>
  <InputGroupInput type="search" aria-label="Tìm kiếm" placeholder="Tìm kiếm" />
</InputGroup>`

const COMPOSITION = `InputGroup
├── InputGroupAddon (align, variant)
│   ├── icon
│   ├── InputGroupText
│   └── InputGroupButton (variant="inline")
├── InputGroupInput | InputGroupTextarea
└── InputGroupButton (variant="segment")`

const COMPARE: readonly ComparisonItem[] = [
  ["input-group", "ô có icon, tiền tố, hậu tố, nút đi kèm."],
  ["input", "ô nhập trơn, không có gì đi kèm."],
  ["button-group", "nhiều nút (hoặc nút và ô) đứng cạnh nhau, mỗi phần có viền riêng."],
  ["field", "trường đầy đủ: nhãn, ô, chữ gợi ý, lỗi."],
  ["select", "chọn một giá trị trong danh sách (mã vùng, tiền tệ sẽ ghép Select vào Input group)."],
]

function Row({ children }: { children: React.ReactNode }) {
  return <div className="flex max-w-80 flex-col gap-sm">{children}</div>
}

export default function InputGroupPage() {
  return (
    <ComponentDoc
      slug="input-group"
      status="Stable"
      figmaNodeId="1090-57817"
      description={
        <p>
          Ô nhập có phần đi kèm: icon, tiền tố, hậu tố, nút. Một khung chung cho 8 type có phần đi kèm của Input
          trong Figma (mật khẩu, tìm kiếm, thẻ thanh toán, chữ đầu, nút cuối...).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>InputGroup có role group; ô bên trong vẫn cần nhãn (FieldLabel, Label với htmlFor, hoặc aria-label). Trong Field, nhãn thuộc về ô gõ; Select, nút đứng cạnh có tên riêng (aria-label).</li>
          <li>Icon chỉ để nhìn (aria-hidden sẵn). Chữ tiền tố, hậu tố quan trọng (đơn vị, tên miền) nên có trong nhãn hoặc chữ gợi ý.</li>
          <li>Nút chỉ có icon phải có accessibleLabel; nút bật tắt (hiện mật khẩu) dùng aria-pressed và giữ nguyên tên.</li>
          <li>Bấm vào chỗ trống của addon thì focus ô. Vòng focus của khung chỉ hiện khi ô được focus; nút có vòng focus riêng.</li>
          <li>Lỗi: đặt trong Field có invalid và FieldError (hoặc aria-invalid kèm aria-describedby). Icon lỗi chỉ để nhìn.</li>
        </>
      }
      comparison={<ComparisonList current="input-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="icon" title="Icon" note="Icon đầu hoặc cuối ô, màu fg-quaternary; 16 px ở xs, sm và 20 px ở md, lg. Icon có class cỡ, class màu riêng hoặc nằm trong component khác (Badge, Kbd) thì giữ nguyên.">
            <div className="flex flex-col gap-xl">
              <Row>
                <Label htmlFor="ic-email">Email</Label>
                <InputGroup>
                  <InputGroupAddon>
                    <EnvelopeIcon />
                  </InputGroupAddon>
                  <InputGroupInput id="ic-email" type="email" placeholder="olivia@untitledui.com" />
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="ic-card">Số thẻ</Label>
                <InputGroup dir="ltr">
                  <InputGroupAddon>
                    <CreditCardIcon />
                  </InputGroupAddon>
                  <InputGroupInput id="ic-card" inputMode="numeric" autoComplete="cc-number" placeholder="1234 1234 1234 1234" />
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="ic-site">Website</Label>
                <InputGroup>
                  <InputGroupInput id="ic-site" placeholder="healing-ui.vercel.app" />
                  <InputGroupAddon align="inline-end">
                    <GlobeIcon />
                  </InputGroupAddon>
                </InputGroup>
              </Row>
            </div>
          </Section>

          <Section level={3} id="text" title="Chữ đầu, cuối" note="variant segment có vạch ngăn (Figma leading-text); không segment thì chữ nằm liền trong ô.">
            <div className="flex flex-col gap-xl">
              <Row>
                <Label htmlFor="tx-url">Website</Label>
                <InputGroup dir="ltr">
                  <InputGroupAddon variant="segment">
                    <InputGroupText>https://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput id="tx-url" placeholder="www.untitledui.com" />
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="tx-price">Giá</Label>
                <InputGroup>
                  <InputGroupInput id="tx-price" inputMode="numeric" placeholder="0" />
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>VND</InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="tx-user">Tên người dùng</Label>
                <InputGroup dir="ltr">
                  <InputGroupAddon>
                    <InputGroupText>@</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput id="tx-user" placeholder="olivia" />
                </InputGroup>
              </Row>
            </div>
          </Section>

          <Section level={3} id="button" title="Nút" note="inline: nút tertiary nằm trong ô. segment: nút secondary dính cạnh phải, cao bằng ô (Figma trailing-button).">
            <div className="flex flex-col gap-xl">
              <Row>
                <Label htmlFor="bt-link">Link chia sẻ</Label>
                <InputGroup>
                  <InputGroupInput id="bt-link" readOnly defaultValue="healing-ui.vercel.app/r/button" />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton icon={<CopyIcon />} accessibleLabel="Sao chép link" />
                  </InputGroupAddon>
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="bt-invite">Mời thành viên</Label>
                <InputGroup>
                  <InputGroupInput id="bt-invite" type="email" placeholder="olivia@untitledui.com" />
                  <InputGroupButton variant="segment" iconLeading={<PaperPlaneIcon className="rtl:-scale-x-100" />}>
                    Gửi
                  </InputGroupButton>
                </InputGroup>
              </Row>
            </div>
          </Section>

          <Section level={3} id="dropdown" title="Dropdown" note="Select đặt trong InputGroupAddon (Figma leading-dropdown, trailing-dropdown, phone-number): nhóm bỏ viền ô Select, chữ text-tertiary, mũi tên 12 (xs, sm) hoặc 16. Select cùng size với nhóm; ô Select cần aria-label vì không có nhãn riêng; menu đặt rộng bằng className.">
            <div className="flex flex-col gap-xl">
              <PhoneDemo />
              <CurrencyDemo />
            </div>
          </Section>

          <Section level={3} id="help" title="Help icon" note="Figma showInputHelpIcon: InputGroupButton có icon circle-question 16 cuối ô, mở Popover có openOnHover. Rê chuột, bấm, Enter hay chạm đều mở; đọc xong bấm ra ngoài thì đóng.">
            <Row>
              <Label htmlFor="help-code">Mã giới thiệu</Label>
              <InputGroup>
                <InputGroupInput id="help-code" placeholder="HEAL24" />
                <InputGroupAddon align="inline-end">
                  <Popover>
                    <PopoverTrigger
                      openOnHover
                      render={
                        <InputGroupButton
                          icon={<CircleQuestionIcon />}
                          accessibleLabel="Mã giới thiệu là gì?"
                          tooltip={false}
                          className="[&_svg]:size-4"
                        />
                      }
                    />
                    <PopoverContent side="top" className="w-70 gap-xxs">
                      <PopoverTitle>Mã giới thiệu</PopoverTitle>
                      <PopoverDescription>Mã 6 ký tự bạn bè gửi cho bạn, nhập để cả hai cùng nhận ưu đãi.</PopoverDescription>
                    </PopoverContent>
                  </Popover>
                </InputGroupAddon>
              </InputGroup>
            </Row>
          </Section>

          <Section level={3} id="password" title="Mật khẩu" note="Ví dụ chép được: ghép một nút bật tắt (aria-pressed) vào ô. Cần ô mật khẩu thì dùng Password input, có sẵn nút mắt và thước đo độ mạnh.">
            <PasswordDemo />
          </Section>

          <Section level={3} id="search" title="Tìm kiếm" note="Ví dụ chép được: nút xoá chỉ hiện khi có chữ; phím tắt là Kbd (⌘K trên máy Apple, Ctrl K ở máy khác).">
            <SearchDemo />
          </Section>

          <Section level={3} id="size" title="Size" note="size đặt ở InputGroup; ô, chữ, nút theo cùng cỡ, icon 16 px ở xs, sm và 20 px ở md, lg.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((s) => (
                <Row key={s}>
                  <Label size={s === "xs" ? "sm" : s} htmlFor={`sz-${s}`}>
                    Tìm kiếm ({s}, cao {HEIGHT[s]})
                  </Label>
                  <InputGroup size={s}>
                    <InputGroupAddon>
                      <MagnifierIcon />
                    </InputGroupAddon>
                    <InputGroupInput id={`sz-${s}`} placeholder="Tìm kiếm" />
                    <InputGroupButton variant="segment">Tìm</InputGroupButton>
                  </InputGroup>
                </Row>
              ))}
            </div>
          </Section>

          <Section level={3} id="states" title="Trạng thái" note="Khoá: disabled ở InputGroup. Chỉ đọc, lỗi theo ô bên trong (icon circle-warning tự hiện cuối ô).">
            <div className="flex flex-col gap-xl">
              <Row>
                <Label htmlFor="st-empty">Chưa nhập</Label>
                <InputGroup dir="ltr">
                  <InputGroupAddon variant="segment">
                    <InputGroupText>https://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput id="st-empty" placeholder="www.untitledui.com" />
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="st-disabled">Khoá</Label>
                <InputGroup dir="ltr" disabled>
                  <InputGroupAddon variant="segment">
                    <InputGroupText>https://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput id="st-disabled" defaultValue="www.untitledui.com" />
                </InputGroup>
              </Row>
              <Row>
                <Label htmlFor="st-readonly">Chỉ đọc</Label>
                <InputGroup dir="ltr">
                  <InputGroupAddon variant="segment">
                    <InputGroupText>https://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput id="st-readonly" readOnly defaultValue="www.untitledui.com" />
                </InputGroup>
              </Row>
              <Field invalid className="max-w-80">
                <FieldLabel>Lỗi</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <EnvelopeIcon />
                  </InputGroupAddon>
                  <InputGroupInput id="st-invalid" type="email" defaultValue="olivia@" />
                </InputGroup>
                <FieldError>Email chưa đúng định dạng.</FieldError>
              </Field>
            </div>
          </Section>

          <Section level={3} id="field" title="Trong Field" note="Nhãn, chữ gợi ý, lỗi nối với ô bên trong như Input.">
            <Field className="max-w-80">
              <FieldLabel required>Tên miền</FieldLabel>
              <InputGroup dir="ltr">
                <InputGroupInput required placeholder="cua-hang" />
                <InputGroupAddon align="inline-end" variant="segment">
                  <InputGroupText>.healing.vn</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FieldDescription>Chỉ chữ thường, số và dấu gạch nối.</FieldDescription>
            </Field>
          </Section>

          <Section level={3} id="counter" title="Bộ đếm ký tự" note="Đặt ở hàng gợi ý (FieldDescription aside), không nằm trong ô; đọc to khi còn 10 ký tự.">
            <CounterDemo />
          </Section>

          <Section level={3} id="color-input" title="Color input" note="ColorInput (@healing/color-input, Figma Color input): ô màu đầu ô mở Color picker, sau là mã hex. Gõ mã sai rồi rời ô để thấy lỗi; cỡ xs đến lg như nhóm; readOnly không mở picker.">
            <div className="flex flex-col gap-3xl">
              <ColorInputFieldDemo />
              <div className="flex max-w-80 flex-col gap-xl">
                {(["xs", "sm", "md", "lg"] as const).map((size) => (
                  <ColorInput key={size} size={size} aria-label={`Màu cỡ ${size}`} />
                ))}
                <ColorInput aria-label="Màu tắt" disabled defaultValue={SAMPLE.green} />
                <ColorInput aria-label="Màu chỉ đọc" readOnly defaultValue={SAMPLE.green} />
              </div>
            </div>
          </Section>
          <Section level={3} id="textarea" title="Nhiều dòng" note="InputGroupTextarea với addon block-end: thanh chữ, nút dưới ô.">
            <Row>
              <Label htmlFor="ta-msg">Tin nhắn</Label>
              <InputGroup>
                <InputGroupTextarea id="ta-msg" placeholder="Viết tin nhắn..." />
                <InputGroupAddon align="block-end" className="justify-between">
                  <InputGroupText>0/280</InputGroupText>
                  <InputGroupButton hierarchy="primary" iconLeading={<PaperPlaneIcon className="rtl:-scale-x-100" />}>
                    Gửi
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </Row>
          </Section>
        </>
      }
      api={[
        { name: "InputGroup", rows: GROUP_PROPS },
        { name: "InputGroupInput", rows: INPUT_PROPS },
        { name: "InputGroupTextarea", rows: TEXTAREA_PROPS },
        { name: "InputGroupAddon", rows: ADDON_PROPS },
        { name: "InputGroupText", rows: TEXT_PROPS },
        { name: "InputGroupButton", rows: BUTTON_PROPS },
        { name: "ColorInput", rows: COLOR_INPUT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Có prop size ở InputGroup (xs, sm, md, lg theo Figma), truyền xuống ô và nút; shadcn chỉ một cỡ.</li>
          <li>Addon có variant segment (vạch ngăn, như Figma leading-text); InputGroupButton có variant segment (nút dính cạnh phải).</li>
          <li>InputGroupButton là Button hoặc Icon button của Healing (truyền icon và accessibleLabel), cỡ tự theo nhóm; shadcn dùng prop size xs, icon-xs.</li>
          <li>Lỗi hiện icon circle-warning cuối ô như Figma (trừ ô mật khẩu); shadcn chỉ đổi màu viền.</li>
          <li>Focus của khung hiện cả khi bấm chuột (như Input), viền 2px border-brand.</li>
          <li>Ô số điện thoại, số thẻ, địa chỉ web, tên có @ ở trang viết từ phải sang trái: đặt dir=&quot;ltr&quot; trên InputGroup để mã vùng, https:// và @ đứng trước như khi viết.</li>
        </>
      }
      shadcnMap={INPUT_GROUP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Figma để 8 type trong set Input; code tách thành Input group, mỗi type là một cách ghép addon.</li>
          <li>password, search, payment-input là ví dụ chép được, không có component riêng.</li>
          <li>leading-dropdown, trailing-dropdown, phone-number là Select đặt trong addon; phone-number của Figma chỉ có cờ, code ví dụ dùng dropdown mã vùng (bộ icon chưa có cờ). Ô nhập cách phần dropdown 8 (Figma 8 đến 12 theo cỡ). Help icon là InputGroupButton có Tooltip. Phím tắt (showShortcut) là Kbd đặt trong addon.</li>
          <li>Bộ đếm ký tự (showCharacterCounter) ở hàng gợi ý của Field (FieldDescription aside), không nằm trong ô.</li>
        </>
      }
    />
  )
}
