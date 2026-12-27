import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import GlobeIcon from "@healing-icons/react/outline/globe"
import StarIcon from "@healing-icons/react/outline/star"
import UserIcon from "@healing-icons/react/outline/user"

import { BadgeRemoveDemo } from "@/components/BadgeRemoveDemo"
import { BadgeFamilyComparison } from "@/components/BadgeFamilyComparison"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BADGE_SHADCN_MAP } from "@/lib/shadcn-map"
import { Badge } from "@/registry/healing/ui/badge"
import {
  BADGE_COLORS,
  BADGE_SIZES,
  BADGE_TYPES,
} from "@/registry/healing/ui/badge-variants"

export const metadata = docMetadata("/docs/components/badge")

const PROPS = [
  [
    "type",
    "outline-pill · outline · soft · strong · solid · modern",
    "outline-pill",
  ],
  [
    "color",
    "gray · brand · error · warning · success · slate · sky · blue · indigo · purple · pink · orange",
    "gray",
  ],
  ["size", "sm · md · lg", "md (Figma sm)"],
  ["dot", "true: chấm trạng thái trước chữ", "không có"],
  ["iconLeading, iconTrailing", "ReactNode: icon 12 px", "không có"],
  ["flag", "ReactNode: cờ 16 px (Figma icon=country)", "không có"],
  ["avatar", "ReactNode: avatar 16 px, Badge luôn bo tròn", "không có"],
  ["onRemove", "hàm: có là hiện nút xoá (Figma icon=x-close)", "không có"],
  ["removeLabel", "string: tên đọc nút xoá", '"Remove {chữ}"'],
  ["accessibleLabel", "string: bắt buộc khi chỉ có icon", "không có"],
] as const

const CODE = `import ArrowUpIcon from "@healing-icons/react/outline/arrow-up"
import StarIcon from "@healing-icons/react/outline/star"
import { Badge } from "@/components/ui/badge"

<Badge color="success" dot>
  Active
</Badge>
<Badge type="soft" color="brand" iconLeading={<ArrowUpIcon />}>
  12%
</Badge>
<Badge color="blue" onRemove={() => console.log("Bỏ Design")}>
  Design
</Badge>
<Badge iconLeading={<StarIcon />} accessibleLabel="Featured" />`

const avatar = (
  <span className="flex items-center justify-center bg-tertiary text-fg-quaternary [&_svg]:size-3">
    <UserIcon />
  </span>
)

export default function BadgePage() {
  return (
    <ComponentDoc
      slug="badge"
      status="Stable"
      figmaNodeId="1046-3819"
      description={
        <p>
          Nhãn nhỏ không bấm được: trạng thái, phân loại, số đếm. Badge bấm được
          (lọc, chọn) dùng Tag hoặc Chip.
         Kích thước mặc định trong code là <code className="font-mono">md</code> (Figma để sm vì kéo từ Assets ra).
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
                  Thẻ span, không vào thứ tự Tab. Chữ là tên; màu chỉ bổ trợ, không
                  mang nghĩa một mình (WCAG 1.4.1).
                </li>
                <li>Dot và icon trang trí, ẩn với trình đọc màn hình.</li>
                <li>
                  Chỉ icon: role=&quot;img&quot; và aria-label lấy từ accessibleLabel
                  (bắt buộc).
                </li>
                <li>
                  Nút xoá: thẻ button, tên đọc &quot;Remove {"{chữ}"}&quot;, Enter và
                  Space kích hoạt, có focus ring. Vùng bấm 16 px đạt WCAG 2.5.8 nhờ
                  ngoại lệ khoảng cách: giữ 24 px quanh nút không có vùng bấm khác.
                  Xoá xong, đưa focus sang Badge kế tiếp.
                </li>
                <li>
                  Giá trị đổi liên tục (số đếm, trạng thái): đặt
                  aria-live=&quot;polite&quot; ở vùng chứa.
                </li>
        </>
      }
      comparison={<BadgeFamilyComparison current="badge" />}
      examples={
        <>
            <Section level={3}
              id="types"
              title="Type và color"
              note="outline-pill mặc định; soft, strong để nhấn mạnh dần; solid nổi nhất; modern khung trung tính trên nền nhiều màu (color chỉ tô dot và icon)."
            >
              <div className="flex flex-col gap-md">
                {BADGE_TYPES.map((t) => (
                  <div key={t} className="flex flex-col gap-sm tablet:flex-row tablet:items-baseline">
                    <code className="w-28 shrink-0 font-mono text-sm text-tertiary">{t}</code>
                    <div className="flex min-w-0 flex-wrap items-center gap-sm">
                      {BADGE_COLORS.map((c) =>
                        t === "modern" ? (
                          <Badge key={c} type={t} color={c} dot>
                            {c}
                          </Badge>
                        ) : (
                          <Badge key={c} type={t} color={c}>
                            {c}
                          </Badge>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section level={3}
              id="content"
              title="Nội dung phụ"
              note="Mỗi lần một thứ: dot, icon trước hoặc sau, cờ, avatar, nút xoá, hoặc chỉ icon."
            >
              <div className="flex flex-col gap-md">
                {(["outline-pill", "outline", "solid"] as const).map((t) => (
                  <div key={t} className="flex flex-wrap items-center gap-md">
                    <code className="w-28 font-mono text-sm text-tertiary">{t}</code>
                    <Badge type={t} color="brand">
                      Label
                    </Badge>
                    <Badge type={t} color="brand" dot>
                      Label
                    </Badge>
                    <Badge type={t} color="brand" iconLeading={<ArrowUpIcon />}>
                      Label
                    </Badge>
                    <Badge type={t} color="brand" iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}>
                      Label
                    </Badge>
                    <Badge type={t} color="brand" flag={<GlobeIcon />}>
                      Label
                    </Badge>
                    <Badge type={t} color="brand" avatar={avatar}>
                      Label
                    </Badge>
                    <Badge
                      type={t}
                      color="brand"
                      iconLeading={<StarIcon />}
                      accessibleLabel="Featured"
                    />
                  </div>
                ))}
              </div>
            </Section>

            <Section level={3} id="size" title="Size" note="sm 20 px, md 24 px, lg 28 px.">
              <div className="flex flex-col gap-md">
                {(["outline-pill", "outline"] as const).map((t) => (
                  <div key={t} className="flex flex-wrap items-center gap-md">
                    {BADGE_SIZES.map((s) => (
                      <Badge key={s} type={t} size={s} color="success" dot>
                        {s}
                      </Badge>
                    ))}
                    {BADGE_SIZES.map((s) => (
                      <Badge
                        key={`${s}-icon`}
                        type={t}
                        size={s}
                        color="success"
                        iconLeading={<ArrowUpIcon />}
                        accessibleLabel={`Tăng, size ${s}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </Section>

            <Section level={3}
              id="remove"
              title="Nút xoá"
              note="Rê chuột, dùng phím Tab để xem hover, focus. Xoá xong focus sang Badge kế tiếp."
            >
              <BadgeRemoveDemo />
            </Section>

        </>
      }
      api={[{ name: "Badge", rows: PROPS }]}
      shadcnMap={BADGE_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>shadcn gộp kiểu khung và màu vào variant (6 giá trị), một cỡ; Healing tách type (6), color (12), size (3) theo Figma.</li>
          <li>Badge không bấm được; shadcn cho render thành link. Cần bấm thì dùng Tag, Chip hoặc Link để có vùng chạm và trạng thái focus đúng.</li>
          <li>Chấm, icon, cờ, avatar, nút xoá là prop, mỗi lần một thứ (TypeScript chặn truyền hai); shadcn đặt làm children.</li>
        </>
      }
      figmaDiff={
        <>
          <li>
                  Figma có trục <code className="font-mono">icon</code> (false, dot,
                  x-close, icon-leading, icon-trailing, only, country, avatar); code
                  không có prop này, truyền nội dung nào hiện nội dung đó.
                </li>
                <li>Kích thước mặc định md (Figma sm).</li>
        </>
      }
    />
  )
}
