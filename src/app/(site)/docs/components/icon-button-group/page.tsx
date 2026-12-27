import DotsIcon from "@healing-icons/react/outline/dots"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import MinusIcon from "@healing-icons/react/outline/minus"
import PlusIcon from "@healing-icons/react/outline/plus"
import ShareUpRightIcon from "@healing-icons/react/outline/share-up-right"
import StarIcon from "@healing-icons/react/outline/star"

import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import {
  IconButtonGroup,
  IconButtonGroupItem,
} from "@/registry/healing/ui/icon-button-group"

export const metadata = docMetadata("/docs/components/icon-button-group")

const PROPS_GROUP = [
  ["aria-label", "string: tên của nhóm (bắt buộc)", ""],
  [
    "hierarchy",
    "secondary · elevated · glass · overlay · overlay-light",
    "secondary",
  ],
  ["orientation", "horizontal · vertical", "horizontal"],
  ["children", "1 đến 3 IconButtonGroupItem", ""],
] as const

const PROPS_ITEM = [
  ["icon", "ReactNode: icon từ @healing-icons/react (bắt buộc)", ""],
  ["accessibleLabel", "string: tên đọc, thành aria-label (bắt buộc)", ""],
  ["dot", "boolean: chấm đỏ báo có mới", "false"],
  ["count", "number: số đếm", "không có"],
  ["disabled, loading, onClick", "như Icon button", ""],
] as const

const CODE = `import {
  IconButtonGroup,
  IconButtonGroupItem,
} from "@/components/ui/icon-button-group"
import DotsIcon from "@healing-icons/react/outline/dots"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"

<IconButtonGroup aria-label="Page actions">
  <IconButtonGroupItem icon={<MagnifierIcon />} accessibleLabel="Search" />
  <IconButtonGroupItem icon={<PlusIcon />} accessibleLabel="Add" />
  <IconButtonGroupItem icon={<DotsIcon />} accessibleLabel="More" />
</IconButtonGroup>`

function Items({ suffix }: { suffix: string }) {
  return (
    <>
      <IconButtonGroupItem
        icon={<MagnifierIcon />}
        accessibleLabel={`Search (${suffix})`}
      />
      <IconButtonGroupItem
        icon={<PlusIcon />}
        accessibleLabel={`Add (${suffix})`}
      />
      <IconButtonGroupItem
        icon={<DotsIcon />}
        accessibleLabel={`More (${suffix})`}
      />
    </>
  )
}

export default function IconButtonGroupPage() {
  return (
    <ComponentDoc
      slug="icon-button-group"
      status="Stable"
      figmaNodeId="18970-439"
      description={
        <p>
          Viên bo tròn gom 1 đến 3 Icon button liền nhau, cho thanh thao tác
          nổi trên trang, ảnh, bản đồ. Mục là Icon button lg (44 px, đủ vùng
          chạm).
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
                  Nhóm là role=&quot;group&quot; với aria-label bắt buộc; mỗi mục có
                  accessibleLabel riêng.
                </li>
                <li>
                  Tab đi qua từng mục. Không phải toolbar có phím mũi tên; cần thanh
                  công cụ thật thì dùng Toolbar (sau).
                </li>
                <li>
                  glass, overlay dựa vào nền trong suốt: khi người dùng bật giảm
                  trong suốt, dùng secondary.
                </li>
        </>
      }
      examples={
        <>
            <Section level={3}
              id="hierarchy"
              title="Hierarchy"
              note="Rê chuột, nhấn và dùng phím Tab: mục tô nền hover của hierarchy, vòng focus vẽ riêng từng mục."
            >
              <div className="flex flex-wrap items-center gap-xl">
                <IconButtonGroup aria-label="Page actions (secondary)">
                  <Items suffix="secondary" />
                </IconButtonGroup>
                <IconButtonGroup
                  hierarchy="elevated"
                  aria-label="Page actions (elevated)"
                >
                  <Items suffix="elevated" />
                </IconButtonGroup>
              </div>
            </Section>

            <Section level={3}
              id="on-media"
              title="Trên ảnh, video, bản đồ"
              note="overlay cho ảnh tối; overlay-light cho ảnh sáng; glass cho thanh nổi trên nội dung cuộn."
            >
              <div className="grid gap-xl tablet:grid-cols-2">
                <div className="flex flex-wrap items-center gap-xl rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
                  <IconButtonGroup
                    hierarchy="overlay"
                    aria-label="Media actions (overlay)"
                  >
                    <IconButtonGroupItem
                      icon={<StarIcon />}
                      accessibleLabel="Favorite (overlay)"
                    />
                    <IconButtonGroupItem
                      icon={<ShareUpRightIcon className="rtl:-scale-x-100" />}
                      accessibleLabel="Share (overlay)"
                    />
                    <IconButtonGroupItem
                      icon={<DotsIcon />}
                      accessibleLabel="More (overlay)"
                    />
                  </IconButtonGroup>
                </div>
                <div className="flex flex-wrap items-center gap-xl rounded-xl bg-(image:--gradient-neutral-50-200-180deg) p-3xl">
                  <IconButtonGroup
                    hierarchy="overlay-light"
                    aria-label="Media actions (overlay-light)"
                  >
                    <IconButtonGroupItem
                      icon={<StarIcon />}
                      accessibleLabel="Favorite (overlay-light)"
                    />
                    <IconButtonGroupItem
                      icon={<ShareUpRightIcon className="rtl:-scale-x-100" />}
                      accessibleLabel="Share (overlay-light)"
                    />
                    <IconButtonGroupItem
                      icon={<DotsIcon />}
                      accessibleLabel="More (overlay-light)"
                    />
                  </IconButtonGroup>
                  <IconButtonGroup hierarchy="glass" aria-label="Page actions (glass)">
                    <Items suffix="glass" />
                  </IconButtonGroup>
                </div>
              </div>
            </Section>

            <Section level={3}
              id="orientation"
              title="Orientation"
              note="vertical: cột nút nổi cạnh bản đồ (phóng to, thu nhỏ), camera."
            >
              <div className="flex flex-wrap items-start gap-xl">
                <IconButtonGroup
                  orientation="vertical"
                  aria-label="Zoom (vertical)"
                >
                  <IconButtonGroupItem
                    icon={<PlusIcon />}
                    accessibleLabel="Zoom in"
                  />
                  <IconButtonGroupItem
                    icon={<MinusIcon />}
                    accessibleLabel="Zoom out"
                  />
                </IconButtonGroup>
                <IconButtonGroup
                  orientation="vertical"
                  hierarchy="elevated"
                  aria-label="Page actions (vertical elevated)"
                >
                  <Items suffix="vertical" />
                </IconButtonGroup>
                <IconButtonGroup aria-label="Single action">
                  <IconButtonGroupItem
                    icon={<DotsIcon />}
                    accessibleLabel="More (single)"
                    dot
                  />
                </IconButtonGroup>
              </div>
            </Section>

        </>
      }
      api={[{ name: "IconButtonGroup", rows: PROPS_GROUP }, { name: "IconButtonGroupItem", rows: PROPS_ITEM }]}
      figmaDiff={
        <>
          <li>
                  Figma chỉ có state default; code thêm hover, active (nền hover
                  của hierarchy trong viên) và focus trên từng mục.
                </li>
                <li>
                  Mục nhận hierarchy từ nhóm, không có size, tone riêng. Tối đa 3
                  mục: ghi trong docs, code không chặn.
                </li>
                <li>Mỗi mục có sẵn tooltip hiện accessibleLabel, như Icon button.</li>
        </>
      }
    />
  )
}
