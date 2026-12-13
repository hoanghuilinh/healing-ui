import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"

// Mục "So sánh" chung cho họ Badge (template ComponentDoc). Nội dung theo dòng "Chọn component: …"
// và "Không dùng khi" trong description Figma của Badge, Badge duo, Badge group, Status badge, Dot.
const FAMILY: readonly ComparisonItem[] = [
  ["badge", "nhãn trạng thái, phân loại ngắn, chỉ đọc."],
  ["badge-group", "câu thông báo ngắn kèm Badge, bấm được, dẫn tới nội dung (hero, đầu trang)."],
  ["badge-duo", "cặp nhãn và giá trị ngắn (Coverage 100%, Version 2.1)."],
  ["count-badge", "số đếm chưa đọc trên icon, tab, mục điều hướng."],
  ["status-badge", "trạng thái công việc có tiến độ: to-do, in-progress, in-review, done, blocked, cancelled."],
  ["dot", "chấm màu đứng riêng cạnh chữ; chấm nằm trong nhãn thì dùng Badge có dot."],
  ["tag", "bấm, xoá được, do người dùng nhập."],
  ["chip", "lọc, chọn, bật tắt."],
]

export function BadgeFamilyComparison({ current }: { current: string }) {
  return <ComparisonList current={current} items={FAMILY} />
}
