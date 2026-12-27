import {
  PaymentMethodIconChoiceDemo,
  PaymentMethodIconCustomDemo,
  PaymentMethodIconDemo,
} from "@/components/PaymentMethodIconDemos"
import {
  ComparisonList,
  type ComparisonItem,
} from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { PAYMENT_METHOD_ICON_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/payment-method-icon")

const PROPS = [
  ["method", "card · card-dark; bỏ qua khi có children", "card"],
  ["size", "sm (34 × 24) · md (46 × 32)", "sm"],
  ["children", "logo riêng (svg, img)", ""],
  ["aria-label", "tên đọc khi đứng một mình", ""],
] as const

const CODE = `import { PaymentMethodIcon } from "@/components/ui/payment-method-icon"

<PaymentMethodIcon size="md" />

// Logo hãng: bản bạn được phép dùng, đứng một mình thì đặt tên bằng aria-label
<PaymentMethodIcon size="md" aria-label="Bank transfer">
  <img src="/logo/bank.svg" alt="" />
</PaymentMethodIcon>`

const COMPOSITION = `PaymentMethodIcon (thẻ trắng có viền)
└── hình thẻ trung tính, hoặc children (logo)`

const COMPARE: readonly ComparisonItem[] = [
  ["payment-method-icon", "logo thẻ, ví, cổng thanh toán."],
  ["featured-icon", "icon trang trí trong khung nền màu."],
  ["avatar", "ảnh hoặc chữ cái của người, công ty."],
]

export default function PaymentMethodIconPage() {
  return (
    <ComponentDoc
      slug="payment-method-icon"
      status="Stable"
      figmaNodeId="1142:83268"
      description={
        <p>
          Thẻ nhỏ cho phương thức thanh toán trong form thanh toán, danh sách
          thẻ đã lưu. Có sẵn hình thẻ trung tính, nhận logo riêng.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>
            Mặc định là hình trang trí (aria-hidden), dùng cạnh chữ như
            &quot;Card ending in 1234&quot;.
          </li>
          <li>Đứng một mình thì truyền aria-label là tên phương thức.</li>
        </>
      }
      comparison={
        <ComparisonList current="payment-method-icon" items={COMPARE} />
      }
      examples={
        <>
          <Section
            level={3}
            id="methods"
            title="Hình có sẵn"
            note="sm 34 × 24, md 46 × 32."
          >
            <PaymentMethodIconDemo />
          </Section>
          <Section
            level={3}
            id="custom"
            title="Logo riêng"
            note="children là svg hoặc img, tự co trong thẻ."
          >
            <PaymentMethodIconCustomDemo />
          </Section>
          <Section level={3} id="choice" title="Trong form thanh toán">
            <PaymentMethodIconChoiceDemo />
          </Section>
        </>
      }
      api={[{ name: "PaymentMethodIcon", rows: PROPS }]}
      shadcnMap={PAYMENT_METHOD_ICON_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn không có Payment method icon.</li>
        </>
      }
      figmaDiff={
        <>
          <li>
            Figma có 56 logo hãng; code chỉ có hai hình trung tính vì logo là
            nhãn hiệu của các hãng. Tải logo từ trang thương hiệu của hãng rồi
            truyền qua children.
          </li>
        </>
      }
    />
  )
}
