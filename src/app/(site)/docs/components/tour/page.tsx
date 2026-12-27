import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { TourBasicDemo, TourSideDemo, TourSpotlightDemo } from "@/components/TourDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TOUR_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/tour")

const TOUR_PROPS = [
  ["steps", "mảng bước { target, title, description?, image?, side? }; target là selector CSS", ""],
  ["open, defaultOpen, onOpenChange", "mở tour (điều khiển hoặc không)", "false"],
  ["step, defaultStep, onStepChange", "bước hiện tại, đếm từ 0", "0"],
  ["onFinish", "gọi khi bấm Done ở bước cuối (Skip, Esc, nút đóng không gọi)", ""],
  ["labels", "chữ Next, Back, Done, Skip, tên nút đóng, hàm step(current, total)", "\"1 of 4\""],
  ["showStep, showClose, showSkip", "ẩn hiện chữ bước, nút đóng, nút Skip (Figma showHeader, showClose, showFooter)", "true"],
  ["arrow", "mũi tên chỉ về đích", "true"],
  ["spotlight", "phủ tối trang, chừa sáng phần tử đích (như Ant Design Tour mask)", "false"],
  ["spotlightPadding", "khoảng sáng quanh phần tử đích, px", "4"],
] as const

const STEP_PROPS = [
  ["target", "selector phần tử đích, ví dụ \"#export\"", ""],
  ["title, description", "tiêu đề (tên khung), mô tả (aria-describedby)", ""],
  ["image", "ảnh minh hoạ, khung cao 140, bo 8 (Figma showImage)", ""],
  ["side", "top · right · bottom · left; thiếu chỗ thì tự lật (Figma placement)", "bottom"],
] as const

const CODE = `"use client"

import * as React from "react"
import { Tour, type TourStep } from "@/components/ui/tour"

const steps: TourStep[] = [
  { target: "#search", title: "Tìm nhanh", description: "Gõ tên đơn để lọc." },
  { target: "#export", title: "Xuất dữ liệu", side: "left" },
]

export function OrdersTour() {
  const [open, setOpen] = React.useState(true)

  return (
    <Tour
      steps={steps}
      open={open}
      onOpenChange={setOpen}
      onFinish={() => localStorage.setItem("orders-tour", "seen")}
    />
  )
}`

const COMPOSITION = `Tour (steps, open, step)
└── khung bước: ảnh · "1 of 4" · tiêu đề + nút đóng · mô tả · Skip … Back Next/Done · mũi tên`

const COMPARE: readonly ComparisonItem[] = [
  ["tour", "chuỗi gợi ý có thứ tự, neo vào phần tử trên trang, giới thiệu tính năng lần đầu."],
  ["popover", "một khung do người dùng bấm mở, chứa nội dung hoặc thao tác."],
  ["tooltip", "chú thích ngắn khi rê chuột, focus; không có nút."],
]

export default function TourPage() {
  return (
    <ComponentDoc
      slug="tour"
      status="Stable"
      figmaNodeId="17018:4968"
      description={
        <p>
          Chuỗi khung gợi ý neo vào từng phần tử trên trang, dẫn người dùng qua tính năng mới theo thứ tự. Mỗi bước có tiêu đề,
          mô tả, ảnh tuỳ chọn và các nút Skip, Back, Next. Tên khác: Coachmark, Spotlight, Onboarding tip.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Khung là dialog không modal, tên lấy từ tiêu đề, mô tả nối aria-describedby; trang phía sau vẫn dùng được.</li>
          <li>Mở tour thì focus vào nút Next; đổi bước thì vùng aria-live đọc &quot;2 of 3&quot;; Back biến mất ở bước đầu thì focus về Next.</li>
          <li>Esc, Skip hoặc nút đóng kết thúc tour và trả focus về phần tử đích; đích chỉ là chữ, hình thì về nút đã mở tour. Bấm ra ngoài không đóng.</li>
          <li>spotlight chỉ là lớp nhìn (aria-hidden, không chặn chuột): trình đọc màn hình và bàn phím không đổi.</li>
          <li>Không tự chuyển bước theo thời gian (WCAG 2.2.1); phần tử đích được cuộn vào tầm nhìn, giảm chuyển động thì cuộn ngay.</li>
        </>
      }
      comparison={<ComparisonList current="tour" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Ba bước" note="Khung 320, đệm 12, các phần cách 10, bo radius-xl; ảnh cao 140; chân Skip (tertiary), Back (secondary), Next (primary), đều size sm.">
            <TourBasicDemo />
          </Section>
          <Section level={3} id="spotlight" title="Spotlight" note="spotlight: phủ tối trang (bg-overlay 70%), chừa sáng phần tử đích cách 4 px (spotlightPadding), bo radius-lg; khung sáng trượt theo từng bước. Lớp phủ chỉ để nhìn, vẫn bấm thử được trên trang.">
            <TourSpotlightDemo />
          </Section>
          <Section level={3} id="side" title="Cạnh" note="side của từng bước: top · right · bottom · left. Bước đơn lẻ ẩn chữ bước và Skip.">
            <TourSideDemo />
          </Section>
        </>
      }
      api={[
        { name: "Tour", rows: TOUR_PROPS },
        { name: "TourStep", rows: STEP_PROPS },
      ]}
      shadcnMap={TOUR_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn chưa có Tour. Dựng trên Base UI Popover (Positioner anchor vào phần tử đích); API dữ liệu steps như Ant Design Tour.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Figma bật tắt các phần bằng property boolean (showHeader, showFooter, showImage); code bật ảnh khi bước có image, ẩn Skip ở bước cuối vì Done đã kết thúc.</li>
          <li>Figma chưa có lớp phủ làm tối trang (spotlight): code làm theo token lớp phủ của Dialog (bg-overlay 70%), khung sáng bo radius-lg.</li>
        </>
      }
    />
  )
}
