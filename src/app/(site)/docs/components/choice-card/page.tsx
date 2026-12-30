import BellIcon from "@healing-icons/react/outline/bell"
import EnvelopeIcon from "@healing-icons/react/outline/envelope"
import RocketIcon from "@healing-icons/react/outline/rocket"
import ShieldCheckIcon from "@healing-icons/react/outline/shield-check"
import UsersIcon from "@healing-icons/react/outline/users"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CHOICE_CARD_SHADCN_MAP } from "@/lib/shadcn-map"
import { Badge } from "@/registry/healing/ui/badge"
import { Checkbox } from "@/registry/healing/ui/checkbox"
import { CheckboxGroup } from "@/registry/healing/ui/checkbox-group"
import { ChoiceCard } from "@/registry/healing/ui/choice-card"
import { FeaturedIcon } from "@/registry/healing/ui/featured-icon"
import { FieldLegend } from "@/registry/healing/ui/field"
import { RadioGroup, RadioGroupItem } from "@/registry/healing/ui/radio-group"
import { Switch } from "@/registry/healing/ui/switch"

export const metadata = docMetadata("/docs/components/choice-card")

const PROPS = [
  ["control", "<Checkbox />, <RadioGroupItem value=\"…\" /> hoặc <Switch />", ""],
  ["title", "tiêu đề, là tên đọc của control", ""],
  ["subtext", "chữ phụ sau tiêu đề (giá, kỳ hạn)", ""],
  ["badge", "Badge sau tiêu đề (stacked: góc phải thân thẻ, trên điện thoại đứng trên giá)", ""],
  ["description", "mô tả dưới tiêu đề (aria-describedby)", ""],
  ["icon", "Featured icon, Avatar, icon thẻ thanh toán ở đầu thẻ", ""],
  ["media", "hình minh hoạ phía trên, rộng hết thẻ, cao 160 (sm 120), bo 4: img, video phủ kín khung, hình khác canh giữa; chỉ cho layout inline", ""],
  ["size", "sm (Text sm, control 16) · md (Text md, control 20)", "md"],
  ["controlPosition", "start · end; mặc định end khi có icon, media", "start"],
  ["layout", "inline (một hàng) · stacked (Figma icon-card: đầu thẻ icon, tiêu đề Text lg, control, kẻ dưới; thân là mô tả và children)", "inline"],
  ["children", "nội dung dưới mô tả: giá, Badge, hàng link (Default, Edit); bấm được, không chọn thẻ", ""],
] as const

const CODE = `import { ChoiceCard } from "@/components/ui/choice-card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup size="md" defaultValue="pro" aria-label="Gói dịch vụ">
  <ChoiceCard
    control={<RadioGroupItem value="basic" />}
    title="Cơ bản"
    description="Cho cá nhân."
  />
  <ChoiceCard
    control={<RadioGroupItem value="pro" />}
    title="Chuyên nghiệp"
    description="Cho nhóm nhỏ."
  />
</RadioGroup>`

const COMPOSITION = `RadioGroup | CheckboxGroup | (div)
└── ChoiceCard (FieldItem: control, icon, media, title, subtext, badge, description)
    └── control: RadioGroupItem | Checkbox | Switch`

const COMPARE: readonly ComparisonItem[] = [
  ["choice-card", "lựa chọn cần tiêu đề, mô tả, icon hoặc giá để so sánh."],
  ["radio-group", "chọn một, lựa chọn ngắn chỉ có nhãn."],
  ["checkbox-group", "chọn nhiều, lựa chọn ngắn."],
  ["switch", "bật tắt một thiết lập trên một dòng gọn, không cần khung thẻ."],
  ["card", "khối nội dung, không phải ô chọn."],
]

function Plans({ size = "md", label }: { size?: "sm" | "md"; label: string }) {
  return (
    <RadioGroup size={size} defaultValue="team" aria-label={label} className="max-w-160">
      <ChoiceCard
        size={size}
        control={<RadioGroupItem value="solo" />}
        icon={<FeaturedIcon size={size} type="modern" color="gray"><RocketIcon /></FeaturedIcon>}
        title="Cá nhân"
        subtext="0đ"
        description="Một người dùng, 3 dự án, lưu trữ 2 GB."
      />
      <ChoiceCard
        size={size}
        control={<RadioGroupItem value="team" />}
        icon={<FeaturedIcon size={size} type="modern" color="gray"><UsersIcon /></FeaturedIcon>}
        title="Nhóm"
        subtext="190.000đ / tháng"
        badge={<Badge size="sm" color="brand">Phổ biến</Badge>}
        description="Đến 10 thành viên, dự án không giới hạn, quyền theo vai trò."
      />
      <ChoiceCard
        size={size}
        control={<RadioGroupItem value="org" />}
        icon={<FeaturedIcon size={size} type="modern" color="gray"><ShieldCheckIcon /></FeaturedIcon>}
        title="Tổ chức"
        subtext="Liên hệ"
        description="Đăng nhập một lần (SSO), nhật ký kiểm tra, hỗ trợ riêng."
      />
    </RadioGroup>
  )
}

const LINE = "h-1.5 rounded-full bg-quaternary"

/** Hình thu nhỏ một màn ứng dụng, vẽ bằng màu token trong data-theme để đúng giao diện mà nó minh hoạ (giữ màu cả ở chế độ tương phản cao). */
function ScreenPreview({ theme }: { theme: "light" | "dark" }) {
  return (
    <div data-theme={theme} className="size-full bg-tertiary ps-2xl pt-2xl forced-color-adjust-none">
      <div className="flex size-full gap-lg rounded-ss-md bg-primary p-lg inset-ring inset-ring-(--color-border-secondary)">
        <div className="flex w-1/4 flex-col gap-sm">
          <div className="mb-xs size-3 rounded-xs bg-brand-solid" />
          <div className={LINE} />
          <div className={LINE} />
          <div className={LINE} />
        </div>
        <div className="flex flex-1 flex-col gap-sm rounded-sm bg-secondary p-md">
          <div className={LINE} />
          <div className="h-1.5 w-2/3 rounded-full bg-quaternary" />
        </div>
      </div>
    </div>
  )
}

const THEMES = [
  { value: "light", title: "Sáng", description: "Nền trắng, chữ tối.", preview: <ScreenPreview theme="light" /> },
  { value: "dark", title: "Tối", description: "Dịu mắt khi làm việc buổi tối.", preview: <ScreenPreview theme="dark" /> },
  {
    value: "system",
    title: "Theo hệ thống",
    description: "Đổi theo thiết lập của máy.",
    preview: (
      <div className="flex size-full *:min-w-0 *:flex-1">
        <ScreenPreview theme="light" />
        <ScreenPreview theme="dark" />
      </div>
    ),
  },
]

export default function ChoiceCardPage() {
  return (
    <ComponentDoc
      slug="choice-card"
      status="Stable"
      figmaNodeId="124-2838"
      description={
        <p>
          Thẻ chọn: một lựa chọn có tiêu đề, mô tả, icon hoặc giá, cả thẻ là vùng bấm. Bọc Radio (chọn một), Checkbox (chọn
          nhiều) hoặc Switch (bật tắt ngay). Thẻ đang chọn có viền brand 2 px.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Control thật bên trong (radio, checkbox, switch); tiêu đề là tên đọc, mô tả nối bằng aria-describedby.</li>
          <li>Nhãn phủ cả thẻ nên bấm chỗ nào cũng chọn; vòng focus bao cả thẻ khi focus bằng phím.</li>
          <li>Chọn một (RadioGroup): Tab vào mục đang chọn, mũi tên chọn. Chọn nhiều, Switch: mỗi thẻ một điểm Tab, Space bật tắt.</li>
          <li>Nhóm cần tên: FieldLegend hoặc aria-label. Lỗi báo ở mức nhóm (FieldError), không chỉ bằng màu.</li>
          <li>Nút, liên kết đặt ở children: bấm chúng không chọn thẻ. Không đặt trong title, subtext, description vì đó là nhãn và mô tả của control.</li>
        </>
      }
      comparison={<ComparisonList current="choice-card" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="radio" title="Chọn một" note="RadioGroup + ChoiceCard có Featured icon: control bên phải, thẻ chọn viền brand 2.">
            <Plans label="Gói dịch vụ" />
          </Section>

          <Section level={3} id="checkbox" title="Chọn nhiều" note="CheckboxGroup + ChoiceCard không icon: ô chọn bên trái.">
            <CheckboxGroup size="md" defaultValue={["email"]} className="max-w-160">
              <FieldLegend variant="label">Nhận thông báo qua</FieldLegend>
              <ChoiceCard control={<Checkbox value="email" />} title="Email" description="Tóm tắt mỗi ngày lúc 8 giờ sáng." />
              <ChoiceCard control={<Checkbox value="push" />} title="Thông báo đẩy" description="Ngay khi có người nhắc tới bạn." />
              <ChoiceCard control={<Checkbox value="sms" />} title="Tin nhắn SMS" subtext="(tính phí)" description="Chỉ cảnh báo bảo mật." disabled />
            </CheckboxGroup>
          </Section>

          <Section level={3} id="switch" title="Bật tắt ngay" note="Switch: thiết lập có hiệu lực ngay (trang Settings); công tắc luôn bên phải.">
            <div className="flex max-w-160 flex-col gap-xl">
              <ChoiceCard
                control={<Switch defaultChecked />}
                controlPosition="end"
                icon={<FeaturedIcon size="md" type="modern" color="gray"><BellIcon /></FeaturedIcon>}
                title="Thông báo trên máy tính"
                description="Hiện thông báo khi ứng dụng đang mở."
              />
              <ChoiceCard
                control={<Switch />}
                controlPosition="end"
                icon={<FeaturedIcon size="md" type="modern" color="gray"><EnvelopeIcon /></FeaturedIcon>}
                title="Bản tin hằng tuần"
                description="Tính năng mới và mẹo dùng, mỗi thứ Hai."
              />
            </div>
          </Section>

          <Section level={3} id="media" title="Có hình minh hoạ" note="media: hình rộng hết thẻ phía trên, control ở cuối dòng chữ; dùng chọn giao diện, bố cục, mẫu, xếp nhiều cột. sm hình cao 120, md cao 160.">
            <RadioGroup size="sm" defaultValue="light" aria-label="Giao diện" className="grid gap-xl tablet:grid-cols-3">
              {THEMES.map((t) => (
                <ChoiceCard key={t.value} size="sm" control={<RadioGroupItem value={t.value} />} media={t.preview} title={t.title} description={t.description} />
              ))}
            </RadioGroup>
            <CheckboxGroup size="md" defaultValue={["cover"]} aria-label="Ảnh trong bộ nhận diện" className="mt-2xl grid gap-xl tablet:grid-cols-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ChoiceCard control={<Checkbox value="cover" />} media={<img src="/examples/landscape.svg" alt="" />} title="Ảnh bìa" description="1600 × 900, dùng cho trang chủ và thư mời." />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ChoiceCard control={<Checkbox value="avatar" />} media={<img src="/examples/avatar-2.svg" alt="" />} title="Ảnh đại diện" description="512 × 512, dùng cho hồ sơ và ứng dụng." />
            </CheckboxGroup>
          </Section>

          <Section level={3} id="stacked" title="Thẻ gói giá (stacked)" note="layout stacked (Figma Radio card type icon-card): đầu thẻ Featured icon, tiêu đề Text lg, radio, kẻ dưới; thân đệm 16 có giá Display md, mô tả; badge ở góc phải thân thẻ, trên điện thoại đứng trên giá.">
            <RadioGroup aria-label="Gói thanh toán" defaultValue="basic" className="grid gap-2xl tablet:grid-cols-2">
              {[
                { value: "basic", title: "Basic plan", price: "$10", hint: "Up to 10 users, 20 GB storage and basic reporting.", current: true, Icon: UsersIcon },
                { value: "business", title: "Business plan", price: "$20", hint: "Up to 50 users, 100 GB storage and advanced reporting.", current: false, Icon: RocketIcon },
              ].map((p) => (
                <ChoiceCard
                  key={p.value}
                  layout="stacked"
                  control={<RadioGroupItem value={p.value} />}
                  icon={
                    <FeaturedIcon size="md" type="modern" color="gray">
                      <p.Icon />
                    </FeaturedIcon>
                  }
                  title={p.title}
                  badge={
                    p.current ? (
                      <Badge type="modern" size="md" color="success" dot>
                        Current plan
                      </Badge>
                    ) : undefined
                  }
                  description={
                    <span className="flex flex-col gap-md">
                      <span className="flex items-end gap-xs">
                        <span className="text-display-md font-semibold text-secondary">{p.price}</span>
                        <span>per month</span>
                      </span>
                      <span>{p.hint}</span>
                    </span>
                  }
                />
              ))}
            </RadioGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="sm: chữ Text sm, control 16, khe 8; md: chữ Text md, control 20, khe 12 (thường dùng).">
            <Plans size="sm" label="Gói dịch vụ, cỡ sm" />
          </Section>
        </>
      }
      api={[{ name: "ChoiceCard", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>shadcn dựng Choice Card bằng FieldLabel bọc Field quanh Checkbox, Radio. Healing gói thành ChoiceCard (icon, mô tả, viền brand khi chọn) vì Figma có ba set thẻ.</li>
        </>
      }
      shadcnMap={CHOICE_CARD_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Checkbox card, Radio card, Switch card là một ChoiceCard, khác prop control.</li>
          <li>type icon-simple, avatar, payment-icon là prop icon (hàng link Default, Edit của payment-icon là children); icon-card là layout=&quot;stacked&quot;; media là prop media, dùng được với cả ba loại thẻ (Figma vẽ ở Radio card và Checkbox card).</li>
          <li>Checkbox card group, Radio card group là CheckboxGroup, RadioGroup có sẵn.</li>
          <li>breakpoint desktop, mobile: thẻ rộng theo khung chứa.</li>
        </>
      }
    />
  )
}
