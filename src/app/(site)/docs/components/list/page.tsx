import BellIcon from "@healing-icons/react/outline/bell"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import GearIcon from "@healing-icons/react/outline/gear"
import GlobeIcon from "@healing-icons/react/outline/globe"
import LockIcon from "@healing-icons/react/outline/lock"
import PencilIcon from "@healing-icons/react/outline/pencil"
import TrashIcon from "@healing-icons/react/outline/trash"
import UserIcon from "@healing-icons/react/outline/user"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { ListSwipeDemo } from "@/components/ListDemos"
import { docMetadata } from "@/lib/page-metadata"
import { LIST_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarFallback } from "@/registry/healing/ui/avatar"
import { Badge } from "@/registry/healing/ui/badge"
import { Card } from "@/registry/healing/ui/card"
import { IconButton } from "@/registry/healing/ui/icon-button"
import {
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListGroup,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemValue,
} from "@/registry/healing/ui/list"

export const metadata = docMetadata("/docs/components/list")

const PROPS_LIST = [["size", "sm (dòng 40, chữ sm, icon 16) · md (dòng 48, chữ md, icon 20) · cell (dòng 44 kiểu iOS Settings, đặt trong ListGroup)", "sm"]] as const
const PROPS_ITEM = [
  ["render", "thẻ của dòng: <a href /> (mở trang) hoặc <button /> (hành động); không có là div không bấm", "div"],
  ["selected", "mục đang chọn: nền bg-selected, tiêu đề đậm màu brand, aria-current", "false"],
  ["disabled", "khoá dòng", "false"],
  ["itemProps", "thuộc tính cho thẻ <li> bao ngoài", ""],
  ["leadingActions, trailingActions", "1 đến 3 ListSwipeAction lộ ra khi vuốt phải, trái (Figma Cell swipe actions); phá huỷ đặt cuối", ""],
] as const
const PROPS_PARTS = [
  ["ListGroup", "nhóm size cell có khung: title (tên danh sách, trên khung), footer (chú thích dưới khung)", ""],
  ["ListSwipeAction", "nút vuốt rộng 72: icon, label, tone gray · brand · danger", ""],
  ["ListItemMedia", "phần đầu: icon, Avatar, Featured icon, Checkbox, Radio", ""],
  ["ListItemContent", "cột chữ, giãn hết chỗ còn lại", ""],
  ["ListItemTitle, ListItemDescription", "tiêu đề và mô tả (lines two)", ""],
  ["ListItemValue", "giá trị hiện tại cạnh chevron", ""],
  ["ListItemActions", "phần cuối: chevron, Icon button, Switch, Badge", ""],
] as const

const CODE = `import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"
import GlobeIcon from "@healing-icons/react/outline/globe"
import {
  List,
  ListItem,
  ListItemActions,
  ListItemContent,
  ListItemMedia,
  ListItemTitle,
  ListItemValue,
} from "@/components/ui/list"

<List>
  <ListItem render={<a href="/settings/language" />}>
    <ListItemMedia>
      <GlobeIcon />
    </ListItemMedia>
    <ListItemContent>
      <ListItemTitle>Ngôn ngữ</ListItemTitle>
    </ListItemContent>
    <ListItemValue>Tiếng Việt</ListItemValue>
    <ListItemActions>
      <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
    </ListItemActions>
  </ListItem>
</List>`

const COMPOSITION = `List (ul role="list", size)
└── ListItem (li; dòng là div, a hoặc button qua render)
    ├── ListItemMedia (icon, Avatar, Checkbox)
    ├── ListItemContent
    │   ├── ListItemTitle
    │   └── ListItemDescription
    ├── ListItemValue
    └── ListItemActions (chevron, Icon button, Switch, Badge)`

const COMPARE: readonly ComparisonItem[] = [
  ["list", "mỗi dòng là một đối tượng (người, tệp, mục cài đặt), có thể mở chi tiết."],
  ["table", "cần nhiều cột để so sánh."],
  ["menu", "danh sách lệnh bật ra từ một nút."],
  ["card", "khung chứa List; List không tự thêm khung."],
]

const SETTINGS = [
  { icon: <UserIcon />, title: "Tài khoản", value: undefined, href: "#basic" },
  { icon: <BellIcon />, title: "Thông báo", value: "Bật", href: "#basic" },
  { icon: <GlobeIcon />, title: "Ngôn ngữ", value: "Tiếng Việt", href: "#basic" },
  { icon: <LockIcon />, title: "Bảo mật", value: undefined, href: "#basic" },
] as const

export default function ListPage() {
  return (
    <ComponentDoc
      slug="list"
      status="Stable"
      figmaNodeId="15672-121"
      description={
        <p>
          Danh sách các đối tượng, mỗi dòng có tiêu đề, mô tả, phần đầu (icon, avatar), giá trị và hành động. Dùng cho danh sách cài đặt, thành
          viên, tệp. Đặt trong Card khi cần khung.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>List là ul role=&quot;list&quot; (Safari bỏ vai trò danh sách khi bỏ dấu đầu dòng), mỗi ListItem là li.</li>
          <li>Dòng mở trang là liên kết (render={"{<a href />}"}), dòng làm hành động là nút; dòng chỉ hiển thị là div.</li>
          <li>selected đặt aria-current; chữ đậm và nền, không chỉ dựa vào màu.</li>
          <li>Không lồng hai điều khiển: dòng có Icon button hoặc Switch thì không bấm cả dòng. Cần cả hai thì tách nút mở chi tiết riêng.</li>
          <li>Icon chevron là aria-hidden; giá trị (ListItemValue) nằm trong tên liên kết nên trình đọc màn hình đọc được.</li>
        </>
      }
      comparison={<ComparisonList current="list" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="basic" title="Danh sách cài đặt" note="Dòng là liên kết, có icon đầu, giá trị và chevron. Đặt trong Card outline, padding 8.">
            <Card className="w-full max-w-(--width-md) p-md">
              <List>
                {SETTINGS.map((s) => (
                  <ListItem key={s.title} render={<a href={s.href} />} selected={s.title === "Ngôn ngữ"}>
                    <ListItemMedia>{s.icon}</ListItemMedia>
                    <ListItemContent>
                      <ListItemTitle>{s.title}</ListItemTitle>
                    </ListItemContent>
                    {s.value ? <ListItemValue>{s.value}</ListItemValue> : null}
                    <ListItemActions>
                      <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
                    </ListItemActions>
                  </ListItem>
                ))}
              </List>
            </Card>
          </Section>

          <Section level={3} id="size" title="Size và hai dòng" note="sm: dòng 40 (hai dòng 50), chữ sm, mô tả xs. md: dòng 48 (hai dòng 62), chữ md, mô tả sm.">
            <div className="flex w-full flex-col gap-3xl">
              {(["sm", "md"] as const).map((size) => (
                <Card key={size} className="w-full max-w-(--width-md) p-md">
                  <List size={size}>
                    <ListItem render={<button type="button" />}>
                      <ListItemMedia>
                        <GearIcon />
                      </ListItemMedia>
                      <ListItemContent>
                        <ListItemTitle>Cài đặt chung ({size})</ListItemTitle>
                        <ListItemDescription>Tên, múi giờ, giao diện</ListItemDescription>
                      </ListItemContent>
                      <ListItemActions>
                        <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
                      </ListItemActions>
                    </ListItem>
                    <ListItem render={<button type="button" />} disabled>
                      <ListItemMedia>
                        <LockIcon />
                      </ListItemMedia>
                      <ListItemContent>
                        <ListItemTitle>Đăng nhập một lần ({size})</ListItemTitle>
                        <ListItemDescription>Chỉ có ở gói Doanh nghiệp</ListItemDescription>
                      </ListItemContent>
                    </ListItem>
                  </List>
                </Card>
              ))}
            </div>
          </Section>

          <Section level={3} id="actions" title="Hành động" note="Icon button tertiary (2xs ở sm, xs ở md) cho sửa, xoá nhanh; dòng có hành động không bấm cả dòng.">
            <Card className="w-full max-w-(--width-md) p-md">
              <List size="md">
                {[
                  ["Hoàng Linh", "linh@healing.vn", "HL"],
                  ["Minh Anh", "anh@healing.vn", "MA"],
                ].map(([name, mail, initials]) => (
                  <ListItem key={name}>
                    <ListItemMedia>
                      <Avatar size="sm">
                        <AvatarFallback>{initials}</AvatarFallback>
                      </Avatar>
                    </ListItemMedia>
                    <ListItemContent>
                      <ListItemTitle>{name}</ListItemTitle>
                      <ListItemDescription>{mail}</ListItemDescription>
                    </ListItemContent>
                    <ListItemActions>
                      <Badge color="success">Quản trị</Badge>
                      <IconButton size="xs" hierarchy="tertiary" icon={<PencilIcon />} accessibleLabel={`Sửa ${name}`} />
                      <IconButton size="xs" hierarchy="tertiary" icon={<TrashIcon />} accessibleLabel={`Xoá ${name}`} />
                    </ListItemActions>
                  </ListItem>
                ))}
              </List>
            </Card>
          </Section>

          <Section
            level={3}
            id="cell"
            title="Cell (iOS)"
            note="size cell trong ListGroup: khung bo 12 nền bg-primary trên nền bg-secondary, dòng 44 (hai dòng 62), ô icon màu 30, kẻ dưới lùi theo ô icon, dòng cuối không kẻ; nhấn giữ nền bg-primary_pressed."
          >
            <div className="w-full max-w-[393px] rounded-xl bg-secondary px-2xl py-3xl">
              <ListGroup title="Chung" footer="Thông báo đẩy cần bật quyền trong cài đặt của máy.">
                <List size="cell">
                  <ListItem render={<a href="#cell" />}>
                    <ListItemMedia>
                      <UserIcon aria-hidden />
                    </ListItemMedia>
                    <ListItemContent>
                      <ListItemTitle>Tài khoản</ListItemTitle>
                    </ListItemContent>
                    <ListItemActions>
                      <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
                    </ListItemActions>
                  </ListItem>
                  <ListItem render={<a href="#cell" />}>
                    <ListItemMedia className="bg-error-solid">
                      <BellIcon aria-hidden />
                    </ListItemMedia>
                    <ListItemContent>
                      <ListItemTitle>Thông báo</ListItemTitle>
                      <ListItemDescription>Âm thanh, huy hiệu</ListItemDescription>
                    </ListItemContent>
                    <ListItemValue>Bật</ListItemValue>
                    <ListItemActions>
                      <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
                    </ListItemActions>
                  </ListItem>
                  <ListItem render={<button type="button" />} disabled>
                    <ListItemMedia>
                      <LockIcon aria-hidden />
                    </ListItemMedia>
                    <ListItemContent>
                      <ListItemTitle>Khoá ứng dụng</ListItemTitle>
                    </ListItemContent>
                    <ListItemActions>
                      <ChevronRightIcon className="rtl:-scale-x-100" aria-hidden />
                    </ListItemActions>
                  </ListItem>
                </List>
              </ListGroup>
            </div>
          </Section>

          <Section
            level={3}
            id="swipe"
            title="Vuốt dòng (swipe actions)"
            note="leadingActions, trailingActions (Figma Cell swipe actions): vuốt phải lộ Ghim, vuốt trái lộ Thêm và Xoá; nút rộng 72, icon 18, nhãn Text xs. Thả quá nửa nút thì mở, chạm dòng để đóng. Bàn phím: Tab vào nút thì dòng tự mở, Esc hoặc rời dòng thì đóng."
          >
            <ListSwipeDemo />
          </Section>
        </>
      }
      api={[
        { name: "List", rows: PROPS_LIST },
        { name: "ListItem", rows: PROPS_ITEM },
        { name: "Phần con", rows: PROPS_PARTS },
      ]}
      shadcnDiff={
        <>
          <li>shadcn gọi Item (ItemGroup, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions); Healing gọi List, ListItem… theo M3, Ant, HIG (luật tên 2).</li>
          <li>List là ul, ListItem là li (shadcn ItemGroup là div role list). Thêm ListItemValue, selected, disabled theo Figma.</li>
          <li>Không có variant outline, muted của Item: khung là Card (Figma đặt List item trong Card).</li>
        </>
      }
      shadcnMap={LIST_SHADCN_MAP}
      figmaDiff={
        <>
          <li>lines one, two suy ra từ có ListItemDescription hay không.</li>
          <li>showLeading, showValue, showActions, showTrailing là có hay không phần con tương ứng; trailing và actions chung ListItemActions.</li>
          <li>state hover, focused, active do trình duyệt; chỉ dòng có render (a, button) mới có hover và focus.</li>
          <li>Cell là size cell của List, Cell group là ListGroup (title, footer). Cell swipe actions là leadingActions, trailingActions với ListSwipeAction (tone gray, brand, danger).</li>
        </>
      }
    />
  )
}
