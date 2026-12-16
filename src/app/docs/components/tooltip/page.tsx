import type { Metadata } from "next"
import { CopyIcon, GearIcon, PenIcon, TrashIcon } from "@healing-icons/react"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TOOLTIP_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/healing/ui/tooltip"

export const metadata: Metadata = { title: "Tooltip" }

const PROVIDER_PROPS = [
  ["delay", "thời gian chờ khi rê chuột (ms); rê từ tooltip này sang tooltip khác trong nhóm thì hiện ngay", "500"],
  ["closeDelay, timeout", "chờ trước khi ẩn; thời gian còn hiện ngay sau khi rời tooltip trước (Base UI)", "0, 400"],
] as const
const ROOT_PROPS = [
  ["open, defaultOpen, onOpenChange", "trạng thái hiện (Base UI Tooltip.Root)", "ẩn"],
  ["disabled", "tắt tooltip, trigger vẫn dùng được", "false"],
] as const
const TRIGGER_PROPS = [
  ["render", "phần tử gắn tooltip, ví dụ render={<Button />}; mặc định là button", "button"],
  ["delay, closeDelay", "chờ khi rê chuột, khi rời (ms). Focus bằng bàn phím hiện ngay", "500, 0"],
] as const
const CONTENT_PROPS = [
  ["variant", "neutral: nền đảo theo mode · stroke: nền sáng có viền, cùng họ Popover · overlay: trên ảnh, video (Figma style)", "neutral"],
  ["arrow", "mũi tên chỉ vào trigger (Figma arrow); cạnh theo side, góc theo align start · end", "false"],
  ["side", "top · right · bottom · left; tự lật khi thiếu chỗ", "top"],
  ["align", "start · center · end", "center"],
  ["sideOffset, alignOffset", "khoảng cách tới trigger (px)", "4 (có arrow: 10), 0"],
  ["description", "dòng mô tả dưới nhãn (Figma supportingText): khung rộng 320, padding 12", "không có"],
  ["shortcut", "chip phím tắt sau nhãn (Figma showShortcut, shortcut). Trigger thêm aria-keyshortcuts", "không có"],
] as const

const CODE = `import { IconButton } from "@/components/ui/icon-button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Icon button tự có tooltip từ accessibleLabel
<IconButton icon={<TrashIcon />} accessibleLabel="Xoá" />

// Phần tử khác
<Tooltip>
  <TooltipTrigger render={<Button hierarchy="secondary" />}>Xuất bản</TooltipTrigger>
  <TooltipContent>Xuất bản phiên bản mới</TooltipContent>
</Tooltip>`

const COMPOSITION = `TooltipProvider (delay)          ← tuỳ chọn, bọc nhóm nút gần nhau
└── Tooltip (open, onOpenChange)
    ├── TooltipTrigger (render)
    └── TooltipContent (variant, arrow, side, align, description, shortcut)`

const COMPARE: readonly ComparisonItem[] = [
  ["tooltip", "chú thích ngắn khi rê chuột hoặc focus; không có nút, link bên trong."],
  ["popover", "bấm để mở; chứa thao tác (ô nhập, nút) hoặc nội dung dài."],
  ["field", "thông tin bắt buộc phải đọc đặt thành hint dưới ô nhập, không giấu trong tooltip."],
]

const SIDES = ["top", "right", "bottom", "left"] as const

export default function TooltipPage() {
  return (
    <ComponentDoc
      slug="tooltip"
      status="Stable"
      figmaNodeId="1052-489"
      description={
        <p>
          Chú thích ngắn hiện khi rê chuột (sau 500 ms) hoặc focus bằng bàn phím (ngay), ẩn khi rời trigger hoặc nhấn Esc.
          Dùng cho tên thao tác của icon button, chữ bị cắt, phím tắt. Không chứa thao tác.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khung có role=&quot;tooltip&quot;. Base UI không nối aria-describedby (khung chỉ có trong DOM khi hiện), nên tooltip là phần nhắc cho người nhìn: icon button đã có aria-label từ accessibleLabel; thông tin thêm mà trình đọc cũng cần thì đặt vào aria-label hoặc aria-description của trigger.</li>
          <li>Hiện khi rê chuột và khi focus; Esc ẩn; rê chuột từ trigger lên tooltip không mất (WCAG 1.4.13).</li>
          <li>Không đặt link, nút trong tooltip; thông tin bắt buộc đặt thành hint (người dùng cảm ứng không rê chuột được).</li>
          <li>Phím tắt: khai báo trên trigger bằng aria-keyshortcuts (ví dụ &quot;Control+B&quot;); chip phím tắt có tên đọc của ký hiệu (⌘ là Command).</li>
          <li>Giảm chuyển động: không có hiệu ứng hiện, ẩn.</li>
        </>
      }
      comparison={<ComparisonList current="tooltip" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Cơ bản" note="TooltipTrigger render phần tử gắn tooltip. Rê chuột chờ 500 ms; Tab tới hiện ngay.">
            <Tooltip>
              <TooltipTrigger render={<Button hierarchy="secondary" size="sm" />}>Xuất bản</TooltipTrigger>
              <TooltipContent>Xuất bản phiên bản mới</TooltipContent>
            </Tooltip>
          </Section>

          <Section level={3} id="icon-button" title="Icon button" note="IconButton tự có tooltip bằng accessibleLabel (tắt bằng tooltip={false}). TooltipProvider: rê qua các nút liền nhau không phải chờ lại.">
            <TooltipProvider>
              <div className="flex items-center gap-xs">
                <IconButton hierarchy="tertiary" icon={<PenIcon />} accessibleLabel="Sửa" />
                <IconButton hierarchy="tertiary" icon={<GearIcon />} accessibleLabel="Cài đặt" />
                <IconButton hierarchy="tertiary" tone="danger" icon={<TrashIcon />} accessibleLabel="Xoá" />
              </div>
            </TooltipProvider>
          </Section>

          <Section level={3} id="arrow" title="Mũi tên và cạnh" note="arrow: tam giác 12 × 6 chỉ vào trigger; side top · right · bottom · left. Thiếu chỗ thì tự lật.">
            <div className="flex flex-wrap items-center gap-md">
              {SIDES.map((side) => (
                <Tooltip key={side}>
                  <TooltipTrigger render={<Button hierarchy="secondary" size="sm" />}>{`side ${side}`}</TooltipTrigger>
                  <TooltipContent side={side} arrow>
                    Tooltip
                  </TooltipContent>
                </Tooltip>
              ))}
              <Tooltip>
                <TooltipTrigger render={<Button hierarchy="secondary" size="sm" />}>align start</TooltipTrigger>
                <TooltipContent align="start" arrow>
                  Mũi tên góc: align start · end
                </TooltipContent>
              </Tooltip>
            </div>
          </Section>

          <Section level={3} id="description" title="Có mô tả" note="description: khung rộng 320, nhãn Semibold và mô tả Medium cách 2 px.">
            <Tooltip>
              <TooltipTrigger render={<Button hierarchy="secondary" size="sm" />}>Đồng bộ</TooltipTrigger>
              <TooltipContent
                arrow
                description="Tải bản mới nhất từ máy chủ rồi gửi thay đổi của bạn lên. Không mất dữ liệu đang sửa."
              >
                Đồng bộ dữ liệu
              </TooltipContent>
            </Tooltip>
          </Section>

          <Section level={3} id="shortcut" title="Phím tắt" note="shortcut: chip phím sau nhãn. Ghi phím ở shortcut, không ghi vào nhãn; trigger thêm aria-keyshortcuts.">
            <Tooltip>
              <TooltipTrigger
                render={<IconButton hierarchy="secondary" icon={<CopyIcon />} accessibleLabel="Sao chép" tooltip={false} aria-keyshortcuts="Meta+C" />}
              />
              <TooltipContent shortcut="⌘C">Sao chép</TooltipContent>
            </Tooltip>
          </Section>

          <Section level={3} id="variants" title="Kiểu" note="neutral (mặc định) nền đảo theo mode · stroke cùng họ Popover, cho canvas, biểu đồ dày · overlay trên ảnh, video.">
            <div className="flex flex-wrap items-center gap-md">
              <Tooltip>
                <TooltipTrigger render={<Button hierarchy="secondary" size="sm" />}>neutral</TooltipTrigger>
                <TooltipContent arrow>Tooltip neutral</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger render={<Button hierarchy="secondary" size="sm" />}>stroke</TooltipTrigger>
                <TooltipContent variant="stroke" arrow>
                  Tooltip stroke
                </TooltipContent>
              </Tooltip>
              <div className="flex items-center rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
                <Tooltip>
                  <TooltipTrigger render={<IconButton hierarchy="overlay" icon={<PenIcon />} accessibleLabel="Sửa ảnh" tooltip={false} />} />
                  <TooltipContent variant="overlay" arrow>
                    Sửa ảnh
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </Section>
        </>
      }
      api={[
        { name: "TooltipProvider", rows: PROVIDER_PROPS },
        { name: "Tooltip", rows: ROOT_PROPS },
        { name: "TooltipTrigger", rows: TRIGGER_PROPS },
        { name: "TooltipContent", rows: CONTENT_PROPS },
      ]}
      shadcnDiff={
        <>
          <li>Chờ 500 ms khi rê chuột (Figma); shadcn đặt TooltipProvider delay 0.</li>
          <li>Mũi tên chỉ hiện khi có arrow (shadcn luôn có). Lý do: Figma mặc định arrow none.</li>
          <li>Thêm variant (neutral, stroke, overlay), description, shortcut theo Figma. Nhãn Text xs Semibold, padding 12 / 8, radius-md, rộng tối đa 320.</li>
        </>
      }
      shadcnMap={TOOLTIP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>arrow 9 giá trị thành arrow (boolean) + side + align: Figma arrow bottom-center là side top; bottom-left là side top, align start.</li>
          <li>Mũi tên góc chỉ vào giữa trigger (Base UI tự tính), không cố định cách mép 20 px; với icon button 36 px hai cách gần như trùng.</li>
          <li>showShortcut là có hay không đặt shortcut; supportingText là có hay không đặt description.</li>
        </>
      }
    />
  )
}
