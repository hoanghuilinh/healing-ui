import HashtagIcon from "@healing-icons/react/outline/hashtag"
import TagIcon from "@healing-icons/react/outline/tag"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { RemovableTags } from "@/components/TagDemos"
import { docMetadata } from "@/lib/page-metadata"
import { TAG_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Dot } from "@/registry/healing/ui/dot"
import { Tag, TagGroup, type TagSize } from "@/registry/healing/ui/tag"

export const metadata = docMetadata("/docs/components/tag")

const PROPS_TAG = [
  ["children", "chữ nhãn; dài thì cắt ba chấm (tối đa 160 ở sm, 200 ở md, lg), đủ chữ ở title", ""],
  ["size", "sm (cao 20) · md (24) · lg (28)", "sm"],
  ["icon, avatar, dot", "phần đầu: icon (fg-quaternary), Avatar 2xs hoặc cờ, chấm màu", ""],
  ["onRemove, removeLabel, removeRef", "nút X; tên đọc mặc định \"Remove <nhãn>\"; ref của nút X", ""],
  ["count", "số đếm cuối thẻ", ""],
  ["invalid", "giá trị sai: viền, nền, chữ lỗi và icon cảnh báo", "false"],
  ["disabled", "khoá thẻ và nút X", "false"],
] as const
const PROPS_GROUP = [
  ["layout", "wrap (xuống dòng) · scroll (một hàng cuộn ngang)", "wrap"],
  ["aria-label", "tên nhóm, ví dụ \"Bộ lọc đã áp\"", ""],
] as const

const CODE = `"use client"

import * as React from "react"
import { Tag, TagGroup } from "@/components/ui/tag"

export function Skills() {
  const [skills, setSkills] = React.useState(["Figma", "Thiết kế", "React"])

  return (
    <TagGroup aria-label="Kỹ năng">
      {skills.map((skill) => (
        <Tag
          key={skill}
          size="md"
          onRemove={() => setSkills((now) => now.filter((s) => s !== skill))}
        >
          {skill}
        </Tag>
      ))}
    </TagGroup>
  )
}`

const COMPOSITION = `TagGroup (ul role="list", layout)
└── Tag (li)
    ├── phần đầu: icon · avatar · dot (aria-hidden)
    ├── nhãn
    └── count · nút X (button "Remove <nhãn>")`

const COMPARE: readonly ComparisonItem[] = [
  ["tag", "giá trị đã nhập hoặc đã áp, gỡ được (người nhận, kỹ năng, bộ lọc đã áp)."],
  ["badge", "nhãn trạng thái, phân loại chỉ đọc."],
  ["chip", "bấm để bật, tắt, lọc nhanh."],
]

const SIZES: readonly TagSize[] = ["sm", "md", "lg"]

export default function TagPage() {
  return (
    <ComponentDoc
      slug="tag"
      status="Stable"
      figmaNodeId="3307-417515"
      description={
        <p>
          Giá trị người dùng đã nhập hoặc đã áp, gỡ được: người nhận, từ khoá, kỹ năng, bộ lọc đã áp. Thẻ hình chữ nhật bo nhẹ, khác Badge (viên
          thuốc chỉ đọc) và Chip (bấm để bật, tắt).
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Tag không có role; nhiều tag đặt trong TagGroup (role list, mỗi tag listitem) có aria-label.</li>
          <li>Nút X là button có tên riêng (&quot;Remove Figma&quot;); Enter, Space, Delete, Backspace đều xoá. Vùng bấm đệm tới 24 px (WCAG 2.5.8).</li>
          <li>Xoá bằng bàn phím thì focus tự sang thẻ kế tiếp, hết thẻ kế thì thẻ trước, hết thẻ thì phần tử đứng cạnh. Muốn focus về chỗ khác, ví dụ ô nhập, thì tự chuyển trong onRemove.</li>
          <li>Icon, avatar, chấm là aria-hidden. invalid có icon cảnh báo để không chỉ dựa vào màu; nói rõ lỗi trong removeLabel hoặc dòng gợi ý của ô.</li>
          <li>disabled: nút X bị khoá, không nhận focus.</li>
        </>
      }
      comparison={<ComparisonList current="tag" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="removable" title="Gỡ được" note="Xoá bằng bàn phím: focus sang thẻ kế tiếp, hết thẻ thì sang nút Khôi phục. Không phải viết gì thêm.">
            <RemovableTags />
          </Section>

          <Section level={3} id="size" title="Size" note="sm cao 20 chữ xs; md cao 24 và lg cao 28 chữ sm. Nút X 16 (sm, md) và 20 (lg).">
            <div className="flex flex-col gap-lg">
              {SIZES.map((size) => (
                <TagGroup key={size} aria-label={`Ví dụ cỡ ${size}`}>
                  <Tag size={size}>Nhãn {size}</Tag>
                  <Tag size={size} count={5}>
                    Có số
                  </Tag>
                </TagGroup>
              ))}
            </div>
          </Section>

          <Section level={3} id="leading" title="Phần đầu" note="icon (12 ở sm, 16 ở md, lg), avatar 2xs (lề trái bằng lề trên), chấm màu.">
            <TagGroup aria-label="Ví dụ phần đầu">
              <Tag size="md" icon={<TagIcon />}>
                Khuyến mãi
              </Tag>
              <Tag size="md" icon={<HashtagIcon />}>
                thiet-ke
              </Tag>
              <Tag
                size="md"
                avatar={
                  <Avatar size="2xs">
                    <AvatarFallback>HL</AvatarFallback>
                  </Avatar>
                }
              >
                Hoàng Linh
              </Tag>
              <Tag size="md" dot={<Dot color="success" />}>
                Đang hoạt động
              </Tag>
            </TagGroup>
          </Section>

          <Section level={3} id="state" title="Invalid và disabled" note="invalid: email sai, trùng (dùng trong Tag input). disabled: khoá cả nút X.">
            <TagGroup aria-label="Ví dụ trạng thái">
              <Tag size="md" invalid>
                lana@exa
              </Tag>
              <Tag size="md" disabled count={3}>
                Đã khoá
              </Tag>
            </TagGroup>
          </Section>

          <Section level={3} id="scroll" title="Một hàng cuộn" note="layout scroll: không xuống dòng, cuộn ngang (hàng bộ lọc trên mobile).">
            <TagGroup layout="scroll" aria-label="Bộ lọc đã áp" className="max-w-80">
              {["Hà Nội", "Đà Nẵng", "TP Hồ Chí Minh", "Cần Thơ", "Huế", "Hải Phòng"].map((c) => (
                <Tag key={c} size="md">
                  {c}
                </Tag>
              ))}
            </TagGroup>
          </Section>
        </>
      }
      api={[
        { name: "Tag", rows: PROPS_TAG },
        { name: "TagGroup", rows: PROPS_GROUP },
      ]}
      shadcnDiff={
        <>
          <li>shadcn không có Tag (chỉ Badge); Healing có Tag riêng vì khác vai trò: có nút xoá là button bên trong (ADS Tag, Ant Tag, React Aria TagGroup).</li>
        </>
      }
      shadcnMap={TAG_SHADCN_MAP}
      figmaDiff={
        <>
          <li>Property icon (false, dot, country, avatar, icon) thành ba prop dot, avatar (cả cờ), icon.</li>
          <li>action x-close là onRemove; count là count; text-only là không có cả hai.</li>
          <li>state hover, focused do trình duyệt (hover và focus của nút X đổi nền, vòng focus của thẻ).</li>
        </>
      }
    />
  )
}
