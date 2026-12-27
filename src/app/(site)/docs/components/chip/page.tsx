import BoltIcon from "@healing-icons/react/outline/bolt"
import HeartIcon from "@healing-icons/react/outline/heart"
import StarIcon from "@healing-icons/react/outline/star"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { CHIP_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarImage } from "@/registry/healing/ui/avatar"
import { DropdownChipDemo, SuggestionChipDemo } from "@/components/ChipDemos"
import { Chip, ChipGroup, type ChipSize, type ChipType } from "@/registry/healing/ui/chip"

export const metadata = docMetadata("/docs/components/chip")

const SIZES: readonly ChipSize[] = ["3xs", "xs", "sm", "md"]
const TYPES: readonly ChipType[] = ["gray", "white", "solid"]
const AVATAR_SIZE = { "3xs": "2xs", xs: "xs", sm: "xs", md: "sm" } as const

const PROPS = [
  ["pressed, defaultPressed, onPressedChange", "trạng thái chọn khi dùng một mình", "false"],
  ["value", "giá trị trong ChipGroup", ""],
  ["size", "3xs · xs · sm · md: cao 24, 32, 36, 40 (hoặc theo nhóm)", "xs"],
  ["type", "gray · white (trên nền xám) · solid (chọn nền brand đặc) · overlay · overlay-light (trên ảnh)", "gray"],
  ["icon", "icon 16 (md: 20) trước chữ", ""],
  ["avatar", "Avatar đầu chip (16, 20, 24); thay icon và dấu check", ""],
  ["showCheck", "dấu check khi chọn", "true"],
  ["count", "số sau chữ (Badge soft gray sm)", ""],
  ["disabled", "không bấm được", "false"],
] as const

const PROPS_SUGGESTION = [
  ["size", "3xs · xs · sm · md (hoặc theo nhóm)", "xs"],
  ["type", "gray · white (trên nền xám)", "gray"],
  ["icon", "icon 16 (md: 20) trước chữ", ""],
  ["onClick, disabled", "như Button", ""],
] as const

const PROPS_DROPDOWN = [
  ["label", "tên tiêu chí, ví dụ \"Trạng thái:\" (bắt buộc)", ""],
  ["value", "giá trị đã chọn: hiện Semibold màu brand, chip chuyển trạng thái chọn", ""],
  ["count", "số giá trị đã chọn (Badge strong brand sm), khi chọn nhiều", ""],
  ["selected", "ép trạng thái chọn khi không có value, count", "theo value, count"],
  ["onClear, clearLabel", "có hàm và đang chọn: nút xoá thay mũi tên; tên đọc nút xoá", "\"Clear filter\""],
  ["size, icon, disabled", "như Chip", "xs"],
  ["wrapperClassName", "lớp của khung bọc chip và nút xoá", ""],
] as const

const PROPS_GROUP = [
  ["value, defaultValue, onValueChange", "mảng giá trị đang chọn", "[]"],
  ["multiple", "chọn nhiều; false chỉ một chip bật", "false"],
  ["layout", "wrap (xuống dòng) · scroll (một hàng cuộn ngang, điện thoại; chip đang chọn tự cuộn vào khung)", "wrap"],
  ["size, type", "cho mọi Chip trong nhóm", ""],
  ["name, required, disabled", "trong form: gửi các giá trị đang chọn, cách nhau dấu phẩy; cần chọn ít nhất một; khoá cả nhóm", ""],
  ["aria-label", "tên nhóm, cần có khi không nằm trong Field", ""],
] as const

const CODE = `import { Chip, ChipGroup } from "@/components/ui/chip"

<ChipGroup multiple defaultValue={["open"]} aria-label="Lọc theo trạng thái">
  <Chip value="open">Đang mở</Chip>
  <Chip value="done" count={12}>
    Đã xong
  </Chip>
</ChipGroup>`

const COMPOSITION = `ChipGroup (toggle group; layout, multiple, size, type)
└── Chip (toggle, aria-pressed; icon, avatar, count)`

const COMPARE: readonly ComparisonItem[] = [
  ["chip", "bật tắt bộ lọc, chọn nhanh danh mục; giữ trạng thái chọn."],
  ["tag", "giá trị đã nhập hoặc đã chọn, có nút xoá."],
  ["toggle-group", "nút công cụ liền nhau (căn lề, B I U), hình như Button."],
  ["segmented-control", "đổi giữa vài chế độ xem, luôn đúng một mục."],
  ["badge", "nhãn trạng thái, không bấm được."],
]

function Categories({ label, type, size }: { label: string; type?: ChipType; size?: ChipSize }) {
  return (
    <ChipGroup multiple defaultValue={["design"]} aria-label={label} type={type} size={size}>
      <Chip value="design" icon={<StarIcon />}>
        Thiết kế
      </Chip>
      <Chip value="code" icon={<BoltIcon />}>
        Lập trình
      </Chip>
      <Chip value="fav" icon={<HeartIcon />}>
        Yêu thích
      </Chip>
    </ChipGroup>
  )
}

export default function ChipPage() {
  return (
    <ComponentDoc
      slug="chip"
      status="Stable"
      figmaNodeId="13696-6812"
      description={
        <p>
          Chip lọc hoặc chọn nhanh: bấm để bật, tắt. Chọn có dấu check, chữ đậm 600, viền hoặc nền brand. Nhiều chip đặt trong
          ChipGroup, chọn một hoặc nhiều, xuống dòng hoặc cuộn ngang trên điện thoại.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Chip là button có aria-pressed (Base UI Toggle): trình đọc màn hình đọc &quot;đã nhấn&quot; khi chọn.</li>
          <li>ChipGroup là role group, tên từ nhãn của Field hoặc aria-label; mũi tên trái phải đi giữa các chip, Tab vào và ra nhóm một lần.</li>
          <li>Khoá cả nhóm hay một chip trong lúc lưu: chip vừa bấm vẫn giữ focus, lưu xong bấm tiếp được. Chip khoá khác thì mũi tên bỏ qua.</li>
          <li>Chọn không chỉ bằng màu: dấu check và chữ 600 (WCAG 1.4.1).</li>
          <li>Cỡ 3xs cao 24, đạt vùng chạm tối thiểu 24 (2.5.8) nhờ khe 8 giữa các chip.</li>
          <li>overlay, overlay-light: chỉ đặt trên ảnh đã có lớp tối hoặc sáng đủ đậm; kiểm chữ trên vùng sáng nhất (4.5:1).</li>
        </>
      }
      comparison={<ComparisonList current="chip" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="group" title="Nhóm chọn nhiều" note="multiple: bật nhiều chip; chip chọn có dấu check, nền brand nhạt, viền brand 1,5.">
            <ChipGroup multiple defaultValue={["open", "mine"]} aria-label="Lọc công việc">
              <Chip value="open" count={8}>Đang mở</Chip>
              <Chip value="mine">Của tôi</Chip>
              <Chip value="late" count={3}>Trễ hạn</Chip>
              <Chip value="done">Đã xong</Chip>
              <Chip value="archived" disabled>Lưu trữ</Chip>
            </ChipGroup>
          </Section>

          <Section level={3} id="single" title="Chọn một" note="Bỏ multiple: bật chip này thì tắt chip kia (danh mục).">
            <ChipGroup defaultValue={["all"]} aria-label="Danh mục">
              <Chip value="all">Tất cả</Chip>
              <Chip value="ui">Giao diện</Chip>
              <Chip value="ux">Trải nghiệm</Chip>
              <Chip value="research">Nghiên cứu</Chip>
            </ChipGroup>
          </Section>

          <Section level={3} id="type" title="Type" note="gray (mặc định), white trên nền xám, solid: chọn thì nền brand đặc, chữ trắng.">
            <div className="flex flex-col gap-xl">
              {TYPES.map((type) => (
                <div key={type} className={type === "white" ? "rounded-xl bg-secondary p-xl" : undefined}>
                  <Categories label={`Danh mục, ${type}`} type={type} />
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="overlay" title="Trên ảnh, video" note="overlay trên ảnh tối, overlay-light trên ảnh sáng: kính mờ, không viền; chọn thì đảo màu.">
            <div className="grid gap-xl tablet:grid-cols-2">
              <div className="flex items-center rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
                <Categories label="Danh mục, overlay" type="overlay" />
              </div>
              <div className="flex items-center rounded-xl bg-(image:--gradient-neutral-50-200-180deg) p-3xl">
                <Categories label="Danh mục, overlay-light" type="overlay-light" />
              </div>
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="3xs, xs, sm, md: cao 24, 32, 36, 40; icon 16 (md: 20).">
            <div className="flex flex-col gap-xl">
              {SIZES.map((size) => (
                <Categories key={size} label={`Danh mục, cỡ ${size}`} size={size} />
              ))}
            </div>
          </Section>

          <Section level={3} id="avatar" title="Avatar" note="Avatar thay icon và dấu check; lề trái bằng lề trên để avatar cách đều ba mép.">
            <div className="flex flex-col gap-xl">
              {SIZES.map((size) => (
                <ChipGroup key={size} multiple defaultValue={["an"]} aria-label={`Người phụ trách, cỡ ${size}`} size={size}>
                  {[
                    ["an", "An", "/examples/avatar-1.svg"],
                    ["binh", "Bình", "/examples/avatar-2.svg"],
                  ].map(([value, name, src]) => (
                    <Chip
                      key={value}
                      value={value}
                      avatar={
                        <Avatar size={AVATAR_SIZE[size]}>
                          <AvatarImage src={src} alt="" />
                        </Avatar>
                      }
                    >
                      {name}
                    </Chip>
                  ))}
                </ChipGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="scroll" title="Cuộn ngang" note="layout scroll: một hàng cuộn ngang trên điện thoại, chip được focus tự cuộn vào khung.">
            <div className="max-w-96 overflow-hidden rounded-xl inset-ring inset-ring-(--color-border-secondary) px-2xl py-xl">
              <ChipGroup layout="scroll" defaultValue={["all"]} aria-label="Danh mục, cuộn ngang">
                {["Tất cả", "Giao diện", "Trải nghiệm", "Nghiên cứu", "Hệ thống", "Minh hoạ", "Chuyển động"].map((label, i) => (
                  <Chip key={label} value={i === 0 ? "all" : label}>
                    {label}
                  </Chip>
                ))}
              </ChipGroup>
            </div>
          </Section>
          <Section level={3} id="suggestion" title="Suggestion chip" note="SuggestionChip (Figma Suggestion chip): nút bấm một lần để gửi hoặc điền lời nhắc, hành động nhanh; không giữ trạng thái chọn, không aria-pressed. Nhóm đặt trong role=group có aria-label.">
            <div className="flex flex-col gap-2xl">
              <SuggestionChipDemo />
              <div className="rounded-xl bg-secondary p-2xl">
                <SuggestionChipDemo size="sm" type="white" />
              </div>
            </div>
          </Section>

          <Section level={3} id="dropdown" title="Dropdown chip" note="DropdownChip (Figma Dropdown chip, Filter chip): chip lọc mở Menu, dùng làm trigger bằng render. Đã chọn: viền brand 1,5, tiêu chí + giá trị Semibold màu brand, nút xoá thay mũi tên; chọn nhiều hiện số. Tiêu chí luôn có giá trị (Sắp xếp) thì bỏ onClear.">
            <div className="flex flex-col gap-2xl">
              <DropdownChipDemo />
              <DropdownChipDemo size="3xs" />
              <DropdownChipDemo size="md" />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Chip", rows: PROPS },
        { name: "ChipGroup", rows: PROPS_GROUP },
        { name: "SuggestionChip", rows: PROPS_SUGGESTION },
        { name: "DropdownChip", rows: PROPS_DROPDOWN },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có Chip; gần nhất là Toggle group. Chip có hình riêng (bo tròn, dấu check, nền brand khi chọn) nên tách component.</li>
        </>
      }
      shadcnMap={CHIP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Trục state (hover, focused, active, disabled) là trạng thái trình duyệt; selected là pressed.</li>
          <li>leading=avatar là prop avatar; showIconLeading là có hoặc không truyền icon; showCount là count.</li>
          <li>Suggestion chip, Dropdown chip là component riêng trong cùng file (khác vai trò ARIA: button thường, button mở menu; Chip là toggle). Filter chip trùng Dropdown chip nên dùng DropdownChip.</li>
          <li>Dropdown chip: nút xoá đặt cạnh chip (không lồng button trong button), che chỗ mũi tên như Figma.</li>
        </>
      }
    />
  )
}
