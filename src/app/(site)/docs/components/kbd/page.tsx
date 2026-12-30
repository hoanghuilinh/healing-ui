import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { KBD_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { Kbd, KbdGroup } from "@/registry/healing/ui/kbd"

export const metadata = docMetadata("/docs/components/kbd")

const KBD_PROPS = [
  ["size", "sm · md: cao 20, 24 px; Text xs, sm Medium. Trong KbdGroup lấy size của nhóm", "sm"],
  ["mod", "boolean: phím bổ trợ theo hệ điều hành đứng trước chữ: ⌘ trên máy Apple, Ctrl ở máy khác", "false"],
  ["children", "chữ hoặc ký hiệu phím; ⌘ ⌥ ⇧ ⌃ ↵ ⌫ ⌦ ⇥ ⎋ và mũi tên tự có tên đọc", "không có"],
] as const

const GROUP_PROPS = [
  ["size", "sm · md: truyền xuống các Kbd bên trong", "theo từng Kbd"],
  ["children", "các Kbd của tổ hợp phím, cách 4 px; giữa hai phím bấm lần lượt đặt một icon mũi tên (16 px)", "không có"],
] as const

const CODE = `import { Kbd, KbdGroup } from "@/components/ui/kbd"

<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>

{
  /* ⌘K trên máy Apple, Ctrl K ở máy khác */
}
<Kbd mod>K</Kbd>`

const COMPOSITION = `KbdGroup (size)
└── Kbd (size, mod)`

const COMPARE: readonly ComparisonItem[] = [
  ["kbd", "hiện phím hoặc tổ hợp phím để người dùng biết bấm gì; chỉ để nhìn."],
  ["badge", "nhãn trạng thái, phân loại; không phải phím."],
  ["tooltip", "lời giải thích khi rê chuột; thường chứa Kbd cho phím tắt."],
]

export default function KbdPage() {
  return (
    <ComponentDoc
      slug="kbd"
      status="Stable"
      figmaNodeId="16465-4201"
      description={
        <p>
          Hiện một phím hoặc tổ hợp phím (phím tắt) để người dùng biết bấm gì. Chỉ để nhìn: không bấm, không chọn
          được.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Thẻ kbd (HTML) cho phím; KbdGroup là kbd bọc kbd, cách HTML chuẩn cho tổ hợp phím.</li>
          <li>Ký hiệu ⌘ ⌥ ⇧ ⌃ ↵ ⌫ và mũi tên tự có tên đọc ẩn (Command, Option, Shift...); ký hiệu hiện ra thì ẩn với trình đọc.</li>
          <li>Không dùng aria-label trên Kbd: thẻ kbd không có vai trò nên aria-label bị cấm.</li>
          <li>Phím tắt của nút: đặt aria-keyshortcuts trên nút; Kbd trong nút có thể aria-hidden để tên nút gọn.</li>
          <li>Chữ text-quaternary đạt 4,5:1 trên nền bg-primary ở cả sáng và tối.</li>
        </>
      }
      comparison={<ComparisonList current="kbd" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Phím" note="Chữ, số hoặc ký hiệu; tối thiểu vuông.">
            <div className="flex flex-wrap items-center gap-md">
              <Kbd>Esc</Kbd>
              <Kbd>Enter</Kbd>
              <Kbd>K</Kbd>
              <Kbd>1</Kbd>
              <Kbd>⌘</Kbd>
            </div>
          </Section>

          <Section level={3} id="size" title="Size" note="sm (mặc định): cao 20, Text xs · md: cao 24, Text sm, dùng cạnh ô nhập, nút từ md.">
            <div className="flex items-center gap-xl">
              <KbdGroup size="sm">
                <Kbd>⇧</Kbd>
                <Kbd>Tab</Kbd>
              </KbdGroup>
              <KbdGroup size="md">
                <Kbd>⇧</Kbd>
                <Kbd>Tab</Kbd>
              </KbdGroup>
            </div>
          </Section>

          <Section level={3} id="group" title="Tổ hợp phím" note="KbdGroup đặt các Kbd cách nhau 4 px. Bấm phím này rồi tới phím kia: đặt mũi tên ở giữa, thêm chữ ẩn cho trình đọc màn hình.">
            <div className="flex flex-col items-start gap-md text-sm text-tertiary">
              <p className="flex items-center gap-md">
                Mở bảng lệnh
                <KbdGroup>
                  <Kbd>Ctrl</Kbd>
                  <Kbd>⇧</Kbd>
                  <Kbd>P</Kbd>
                </KbdGroup>
              </p>
              <p className="flex items-center gap-md">
                Dùng
                <KbdGroup>
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                </KbdGroup>
                để chọn,
                <Kbd>↵</Kbd>
                để mở
              </p>
              <p className="flex items-center gap-md">
                Tạo việc mới
                <KbdGroup>
                  <Kbd mod>K</Kbd>
                  <ArrowRightIcon aria-hidden />
                  <span className="sr-only">rồi</span>
                  <Kbd>N</Kbd>
                </KbdGroup>
              </p>
            </div>
          </Section>

          <Section level={3} id="mod" title="Theo hệ điều hành" note="mod: ⌘ trên máy Apple, Ctrl ở máy khác (Windows, Linux). Trước khi trang tải xong hiện ⌘.">
            <div className="flex flex-wrap items-center gap-xl">
              <Kbd mod>K</Kbd>
              <KbdGroup>
                <Kbd mod />
                <Kbd>⇧</Kbd>
                <Kbd>S</Kbd>
              </KbdGroup>
            </div>
          </Section>

          <Section level={3} id="button" title="Trong nút" note="Phím tắt cạnh chữ của nút; nút đặt aria-keyshortcuts.">
            <div className="flex flex-wrap items-center gap-md">
              <Button hierarchy="secondary" size="sm" aria-keyshortcuts="Control+S Meta+S">
                Lưu
                <Kbd mod aria-hidden="true" className="ms-xs">
                  S
                </Kbd>
              </Button>
            </div>
          </Section>

          <Section level={3} id="input-group" title="Trong Input group" note="Figma Input search showShortcut: Kbd đặt trong addon cuối ô.">
            <div className="max-w-80">
              <InputGroup>
                <InputGroupAddon>
                  <MagnifierIcon />
                </InputGroupAddon>
                <InputGroupInput type="search" aria-label="Tìm tài liệu" placeholder="Tìm tài liệu" />
                <InputGroupAddon align="inline-end">
                  <Kbd mod aria-hidden="true">
                    K
                  </Kbd>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "Kbd", rows: KBD_PROPS },
        { name: "KbdGroup", rows: GROUP_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Không nền, viền 1 px border-secondary, chữ text-quaternary (Figma); shadcn nền muted, không viền.</li>
          <li>Có size sm, md (cao 20, 24) theo Figma; shadcn một cỡ.</li>
          <li>Ký hiệu phím tự có tên đọc cho trình đọc màn hình.</li>
          <li>Prop mod: ⌘ hoặc Ctrl theo hệ điều hành.</li>
          <li>Ở trang viết từ phải sang trái, tổ hợp phím vẫn đọc từ trái sang phải (⌘K). Bản shadcn đảo thứ tự các phím theo trang.</li>
          <li>Trong Tooltip: đặt phím ở prop shortcut của TooltipContent, viền phím lấy màu chữ nên đọc được trên nền tối; shadcn dùng class theo ngữ cảnh.</li>
        </>
      }
      shadcnMap={KBD_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Thêm KbdGroup cho tổ hợp phím (Figma đặt nhiều Kbd cạnh nhau).</li>
          <li>Prop mod tự đổi ⌘ và Ctrl theo máy; Figma ghi cứng ⌘.</li>
          <li>Cho phép icon 12 px (sm), 14 px (md) bên trong; Figma chưa có.</li>
        </>
      }
    />
  )
}
