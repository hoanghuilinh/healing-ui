import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { AVATAR_GROUP_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { AvatarGroup, AvatarGroupAdd, AvatarGroupCount, type AvatarGroupSize } from "@/registry/healing/ui/avatar-group"

export const metadata = docMetadata("/docs/components/avatar-group")

const PEOPLE = [
  { name: "An", initials: "AN", src: "/examples/avatar-1.svg" },
  { name: "Bình", initials: "BT", src: "/examples/avatar-2.svg" },
  { name: "Chi", initials: "CL", src: "/examples/avatar-3.svg" },
  { name: "Dũng", initials: "DN", src: "" },
  { name: "Hà", initials: "HV", src: "" },
] as const

const SIZES: readonly AvatarGroupSize[] = ["sm", "md", "lg"]

const PROPS_GROUP = [
  ["size", "sm · md · lg: cỡ Avatar bên trong 24, 32, 40 px (Figma Avatar group xs, sm, md; Compact sm, md, lg)", "md"],
  ["variant", "default (chồng -4, -8, -12; ô +N tròn; nút thêm) · compact (khung pill, chồng -2, số đếm là chữ)", "default"],
  ["stroke", "chỉ compact: viền border-secondary quanh khung", "false"],
  ["aria-label", "tên nhóm, ví dụ \"Thành viên dự án\"", ""],
] as const

const PROPS_COUNT = [
  ["children", "chữ hiển thị, ví dụ \"+5\"", ""],
  ["label", "tên đọc cho trình đọc màn hình, ví dụ \"và 5 người khác\"", "đọc children"],
] as const

const PROPS_ADD = [
  ["accessibleLabel", "tên nút (chỉ có icon), hiện cả ở tooltip", "\"Add people\""],
  ["tooltip", "hiện tooltip khi rê chuột, focus", "true"],
  ["onClick, disabled", "như button", ""],
] as const

const CODE = `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  AvatarGroup,
  AvatarGroupAdd,
  AvatarGroupCount,
} from "@/components/ui/avatar-group"

<AvatarGroup size="md" aria-label="Thành viên dự án">
  <Avatar>
    <AvatarImage src="/an.jpg" alt="An" />
    <AvatarFallback>AN</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>BT</AvatarFallback>
  </Avatar>
  <AvatarGroupCount label="và 5 người khác">+5</AvatarGroupCount>
  <AvatarGroupAdd onClick={() => console.log("Mời thành viên")} />
</AvatarGroup>`

const COMPOSITION = `AvatarGroup (div role="group"; size, variant, stroke)
├── Avatar (cỡ theo size của nhóm, chồng lên nhau)
├── AvatarGroupCount (default: ô tròn +N; compact: chữ +N)
└── AvatarGroupAdd (button, tooltip; chỉ variant default)`

const COMPARE: readonly ComparisonItem[] = [
  ["avatar-group", "nhiều người tham gia chồng lên nhau, kèm số người còn lại."],
  ["avatar", "một người."],
  ["list", "cần tên và thông tin từng người."],
]

function People({ count = 4 }: { count?: number }) {
  return PEOPLE.slice(0, count).map((p) => (
    <Avatar key={p.name}>
      {p.src ? <AvatarImage src={p.src} alt={p.name} /> : null}
      <AvatarFallback>{p.initials}</AvatarFallback>
    </Avatar>
  ))
}

export default function AvatarGroupPage() {
  return (
    <ComponentDoc
      slug="avatar-group"
      status="Stable"
      figmaNodeId="18277-57803"
      description={
        <p>
          Nhiều avatar chồng lên nhau để cho thấy ai đang tham gia (thành viên dự án, người xem tài liệu), kèm số người còn lại và
          nút thêm người. Bản compact gọn trong khung pill cho hàng bảng, thẻ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>AvatarGroup là role=&quot;group&quot;: luôn đặt aria-label nói đây là nhóm gì (&quot;Thành viên dự án&quot;). Cần trình đọc báo số người thì nói trong aria-label (&quot;Thành viên dự án, 10 người&quot;).</li>
          <li>Mỗi AvatarImage có alt là tên người; avatar chỉ có chữ viết tắt thì thêm role=&quot;img&quot; và aria-label tên đầy đủ trên Avatar.</li>
          <li>AvatarGroupCount: &quot;+5&quot; đọc là &quot;cộng 5&quot;; truyền label (&quot;và 5 người khác&quot;) để rõ nghĩa. Cần xem đủ danh sách thì bọc số đếm trong Popover hoặc Menu.</li>
          <li>AvatarGroupAdd là button có tên (&quot;Add people&quot;) và tooltip; vòng focus focus-ring, disabled mờ 50%.</li>
        </>
      }
      comparison={<ComparisonList current="avatar-group" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="default" title="Mặc định" note="Avatar viền trắng 1.5 px để tách nhau; ô +N là avatar chữ màu gray; nút thêm viền nét đứt.">
            <AvatarGroup aria-label="Thành viên dự án">
              <People count={5} />
              <AvatarGroupCount label="và 5 người khác">+5</AvatarGroupCount>
              <AvatarGroupAdd />
            </AvatarGroup>
          </Section>

          <Section level={3} id="size" title="Size" note="sm, md, lg: Avatar 24, 32, 40 px, chồng 4, 8, 12 px.">
            <div className="flex flex-col gap-lg">
              {SIZES.map((size) => (
                <AvatarGroup key={size} size={size} aria-label={`Ví dụ cỡ ${size}`}>
                  <People />
                  <AvatarGroupCount label="và 5 người khác">+5</AvatarGroupCount>
                  <AvatarGroupAdd />
                </AvatarGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="compact" title="Compact" note="Khung pill nền bg-primary, bóng shadow-xs; avatar chồng 2 px; số đếm chữ text-tertiary. stroke thêm viền border-secondary.">
            <div className="flex flex-col gap-lg">
              {SIZES.map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-xl">
                  <AvatarGroup variant="compact" size={size} aria-label={`Người xem, cỡ ${size}`}>
                    <People count={3} />
                    <AvatarGroupCount label="và 4 người khác">+4</AvatarGroupCount>
                  </AvatarGroup>
                  <AvatarGroup variant="compact" stroke size={size} aria-label={`Người xem có viền, cỡ ${size}`}>
                    <People count={3} />
                    <AvatarGroupCount label="và 4 người khác">+4</AvatarGroupCount>
                  </AvatarGroup>
                </div>
              ))}
            </div>
          </Section>

          <Section level={3} id="add-disabled" title="Nút thêm bị khoá" note="Hết chỗ hoặc không có quyền mời: disabled, mờ 50%.">
            <AvatarGroup size="sm" aria-label="Nhóm đã đủ người">
              <People count={3} />
              <AvatarGroupAdd disabled accessibleLabel="Add people (group is full)" />
            </AvatarGroup>
          </Section>
        </>
      }
      api={[
        { name: "AvatarGroup", rows: PROPS_GROUP },
        { name: "AvatarGroupCount", rows: PROPS_COUNT },
        { name: "AvatarGroupAdd", rows: PROPS_ADD },
      ]}
      shadcnDiff={
        <>
          <li>shadcn đặt AvatarGroup, AvatarGroupCount trong avatar; Healing tách file avatar-group để cài riêng (cần Tooltip cho nút thêm).</li>
          <li>Thêm variant compact, stroke và AvatarGroupAdd theo Figma; nhóm có role=&quot;group&quot; để đặt aria-label.</li>
        </>
      }
      shadcnMap={AVATAR_GROUP_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Hai set Avatar group và Compact avatar group gộp thành một component, chọn bằng variant.</li>
          <li>A11y của Figma gợi ý danh sách ul; code dùng role=&quot;group&quot; có tên như shadcn, vì phần con đặt thẳng (Avatar, AvatarGroupCount, AvatarGroupAdd) nên không bọc li được an toàn.</li>
          <li>size theo cỡ Avatar bên trong (sm, md, lg) cho cả hai; Figma Avatar group gọi là xs, sm, md.</li>
          <li>showAddMoreButton là có hay không AvatarGroupAdd; slot avatars là children; value của compact là AvatarGroupCount.</li>
          <li>state hover, focused, disabled của nút thêm do trình duyệt; tooltip lúc hover là Tooltip của code.</li>
        </>
      }
    />
  )
}
