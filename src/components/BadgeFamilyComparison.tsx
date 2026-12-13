import Link from "next/link"

// Mục "So sánh" chung cho họ Badge (template ComponentDoc). Nội dung theo dòng "Chọn component: …"
// và "Không dùng khi" trong description Figma của Badge, Badge duo, Badge group, Status badge, Dot.
const FAMILY = [
  ["badge", "Badge", "nhãn trạng thái, phân loại ngắn, chỉ đọc."],
  ["badge-group", "Badge group", "câu thông báo ngắn kèm Badge, bấm được, dẫn tới nội dung (hero, đầu trang)."],
  ["badge-duo", "Badge duo", "cặp nhãn và giá trị ngắn (Coverage 100%, Version 2.1)."],
  ["count-badge", "Count badge", "số đếm chưa đọc trên icon, tab, mục điều hướng."],
  ["status-badge", "Status badge", "trạng thái công việc có tiến độ: to-do, in-progress, in-review, done, blocked, cancelled."],
  ["dot", "Dot", "chấm màu đứng riêng cạnh chữ; chấm nằm trong nhãn thì dùng Badge có dot."],
  [null, "Tag", "bấm, xoá được, do người dùng nhập (chưa có trang)."],
  [null, "Chip", "lọc, chọn, bật tắt (chưa có trang)."],
] as const

export function BadgeFamilyComparison({ current }: { current: string }) {
  return (
    <>
      {FAMILY.map(([slug, name, what]) => (
        <li key={name}>
          {slug === current ? (
            <strong className="font-semibold text-primary">{name} (trang này)</strong>
          ) : slug ? (
            <Link
              href={`/docs/components/${slug}`}
              className="text-brand-secondary underline underline-offset-4"
            >
              {name}
            </Link>
          ) : (
            name
          )}
          : {what}
        </li>
      ))}
    </>
  )
}
