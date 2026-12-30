import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"
import CopyIcon from "@healing-icons/react/outline/copy"
import PencilIcon from "@healing-icons/react/outline/pencil"
import ShareRightIcon from "@healing-icons/react/outline/share-right"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BUTTON_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { ButtonGroup, ButtonGroupItem } from "@/registry/healing/ui/button-group"
import { Dot } from "@/registry/healing/ui/dot"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/registry/healing/ui/menu"

import { PressedExample, StepperExample } from "./examples"

export const metadata = docMetadata("/docs/components/button-group")

const PROPS = [
  ["size", "sm · md: cao 36, 40 px; mọi mục theo nhóm", "sm"],
  ["orientation", "horizontal · vertical", "horizontal"],
  ["aria-label", "tên của nhóm (nên có)", ""],
] as const

const ITEM_PROPS = [
  ["pressed", "nút bật tắt công cụ: aria-pressed, nền nhấn (Figma current)", "không"],
  ["iconOnly", "chỉ icon: rộng 40 (sm), 44 (md); bắt buộc aria-label", "false"],
  ["disabled", "chữ và icon mờ 50%, khung giữ nguyên", "false"],
  ["render", "đổi thẻ hoặc làm trigger: MenuTrigger render={<ButtonGroupItem />}", "<button>"],
] as const

const TEXT_PROPS = [
  ["render", "đổi thẻ (ví dụ output); giá trị đổi khi bấm thì thêm aria-live=\"polite\"", "<div>"],
] as const

const CODE = `import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"

<ButtonGroup aria-label="Thao tác với tệp">
  <ButtonGroupItem>Sao chép</ButtonGroupItem>
  <ButtonGroupItem>Sửa</ButtonGroupItem>
  <ButtonGroupItem>Chia sẻ</ButtonGroupItem>
</ButtonGroup>`

const COMPOSITION = `ButtonGroup (size, orientation)
├── ButtonGroupItem (pressed, iconOnly, render)
│   └── icon hoặc Dot, rồi chữ
└── ButtonGroupText (giá trị không bấm được)`

const COMPARE: readonly ComparisonItem[] = [
  ["button-group", "nhóm hành động cùng chủ đề; mỗi nút làm một việc."],
  ["segmented-control", "chọn đúng một cách xem, kỳ, đơn vị (Ngày, Tuần, Tháng)."],
  ["toggle-group", "bật tắt định dạng trên thanh công cụ, đi bằng phím mũi tên."],
  ["tabs", "chuyển khung nội dung."],
]

export default function ButtonGroupPage() {
  return (
    <ComponentDoc
      slug="button-group"
      status="Stable"
      figmaNodeId="18277-38156"
      description={
        <p>
          Các nút liền nhau trong một khung cho hành động cùng chủ đề: thao tác trên một đối tượng (Sao chép, Sửa, Chia sẻ), bước tăng
          giảm, phân trang. Khung lo viền ngoài, bo góc và bóng; các nút chia nhau bằng đường kẻ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>ButtonGroup có role=&quot;group&quot;; đặt aria-label để trình đọc màn hình đọc tên nhóm.</li>
          <li>Tab đi qua từng nút. Thanh công cụ cần phím mũi tên thì dùng Toggle group.</li>
          <li>Đang đứng ở nút mà nút bị khoá (giảm tới 1) thì vẫn giữ focus tới khi người dùng đi chỗ khác.</li>
          <li>Nút chỉ icon phải có aria-label. Nút bật tắt dùng pressed (aria-pressed), không dùng để chọn một trong nhiều.</li>
          <li>Giá trị trong ButtonGroupText đổi khi bấm thì thêm aria-live=&quot;polite&quot;.</li>
        </>
      }
      comparison={<ComparisonList current="button-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="Figma icon=false. Mỗi nút một hành động.">
            <ButtonGroup aria-label="Thao tác với tệp">
              <ButtonGroupItem>Sao chép</ButtonGroupItem>
              <ButtonGroupItem>Sửa</ButtonGroupItem>
              <ButtonGroupItem>Chia sẻ</ButtonGroupItem>
            </ButtonGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="sm (36, mặc định) và md (40).">
            <div className="flex flex-col items-start gap-xl">
              {(["sm", "md"] as const).map((size) => (
                <ButtonGroup key={size} size={size} aria-label={`Thao tác size ${size}`}>
                  <ButtonGroupItem>Sao chép</ButtonGroupItem>
                  <ButtonGroupItem>Sửa</ButtonGroupItem>
                  <ButtonGroupItem>Chia sẻ</ButtonGroupItem>
                </ButtonGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="leading" title="Icon trước chữ" note="Figma icon=leading: icon 20 px fg-quaternary. Dot cũng đặt được ở đầu nút.">
            <div className="flex flex-col items-start gap-xl">
              <ButtonGroup aria-label="Thao tác với tệp, có icon">
                <ButtonGroupItem>
                  <CopyIcon />
                  Sao chép
                </ButtonGroupItem>
                <ButtonGroupItem>
                  <PencilIcon />
                  Sửa
                </ButtonGroupItem>
                <ButtonGroupItem>
                  <ShareRightIcon className="rtl:-scale-x-100" />
                  Chia sẻ
                </ButtonGroupItem>
              </ButtonGroup>
              <ButtonGroup aria-label="Lọc theo trạng thái">
                <ButtonGroupItem>
                  <Dot size="md" color="success" />
                  Đang chạy
                </ButtonGroupItem>
                <ButtonGroupItem>
                  <Dot size="md" color="gray" />
                  Đã dừng
                </ButtonGroupItem>
              </ButtonGroup>
            </div>
          </Section>

          <Section level={3} id="icon-only" title="Chỉ icon" note="Figma icon=only: phân trang, mỗi nút có aria-label.">
            <ButtonGroup aria-label="Phân trang">
              <ButtonGroupItem iconOnly aria-label="Trang trước">
                <ArrowLeftIcon className="rtl:-scale-x-100" />
              </ButtonGroupItem>
              <ButtonGroupItem iconOnly aria-label="Trang sau">
                <ArrowRightIcon className="rtl:-scale-x-100" />
              </ButtonGroupItem>
            </ButtonGroup>
          </Section>

          <Section level={3} id="stepper" title="Tăng giảm" note="Figma icon=stepper: nút trừ, ButtonGroupText, nút cộng. Nút trừ tắt ở giá trị nhỏ nhất.">
            <StepperExample />
          </Section>

          <Section level={3} id="split" title="Nút tách có menu" note="Nút chính và nút mở Menu: MenuTrigger render={<ButtonGroupItem iconOnly />}.">
            <ButtonGroup aria-label="Xuất báo cáo">
              <ButtonGroupItem>Xuất PDF</ButtonGroupItem>
              <Menu>
                <MenuTrigger render={<ButtonGroupItem iconOnly aria-label="Định dạng khác" />}>
                  <ChevronDownIcon />
                </MenuTrigger>
                <MenuContent align="end">
                  <MenuItem>Xuất Excel</MenuItem>
                  <MenuItem>Xuất CSV</MenuItem>
                </MenuContent>
              </Menu>
            </ButtonGroup>
          </Section>

          <Section level={3} id="pressed" title="Nút bật tắt" note="pressed: aria-pressed, nền bg-primary-hover, viền trong 1.5 px (Figma current=true). Chỉ cho công cụ bật tắt.">
            <PressedExample />
          </Section>

          <Section level={3} id="vertical" title="Dọc" note="orientation=&quot;vertical&quot;: đường chia nằm dưới mỗi nút.">
            <ButtonGroup orientation="vertical" aria-label="Thu phóng bản đồ">
              <ButtonGroupItem>Phóng to</ButtonGroupItem>
              <ButtonGroupItem>Thu nhỏ</ButtonGroupItem>
            </ButtonGroup>
          </Section>
        </>
      }
      api={[
        { name: "ButtonGroup", rows: PROPS },
        { name: "ButtonGroupItem", rows: ITEM_PROPS },
        { name: "ButtonGroupText", rows: TEXT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn nhóm Button có sẵn và gỡ bo góc của từng nút; Healing có ButtonGroupItem riêng theo Figma (không viền, bóng riêng; đường chia do mục vẽ) và size đặt ở nhóm.</li>
          <li>Không có ButtonGroupSeparator: các mục đã có đường chia như Figma.</li>
          <li>Thêm pressed cho nút bật tắt công cụ (Figma current).</li>
        </>
      }
      shadcnMap={BUTTON_GROUP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>icon (false, stepper, leading, only) không phải prop của nhóm: đặt icon, ButtonGroupText vào từng mục.</li>
          <li>current thành pressed (aria-pressed), chỉ cho công cụ bật tắt; chọn một dùng Segmented control.</li>
          <li>iconPosition=dot: đặt Dot làm con, khoảng cách tự lên 8.</li>
        </>
      }
    />
  )
}
