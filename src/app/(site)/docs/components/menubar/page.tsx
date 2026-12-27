import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { MENUBAR_SHADCN_MAP } from "@/lib/shadcn-map"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/registry/healing/ui/menubar"

export const metadata = docMetadata("/docs/components/menubar")

const ROOT_PROPS = [
  ["size", "sm (thanh 40, mục 32, Text sm) · md (thanh 48, mục 40, Text md)", "sm"],
  ["loopFocus", "phím mũi tên đi hết thì quay vòng", "true"],
  ["modal", "khoá cuộn, chặn bấm ngoài khi menu mở", "true"],
  ["disabled", "khoá cả thanh", "false"],
] as const

const TRIGGER_PROPS = [
  ["children", "nhãn mục (Tệp, Sửa)", ""],
  ["disabled", "khoá mục", "false"],
] as const

const CONTENT_PROPS = [
  ["align, sideOffset", "canh theo mục: start · center · end; cách 8", "start, 8"],
  ["children", "MenubarItem, MenubarCheckboxItem, MenubarRadioGroup, MenubarSub… (cùng API Menu)", ""],
] as const

const CODE = `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Tệp</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        Tệp mới <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`

const COMPOSITION = `Menubar (size)                  ← role="menubar"
└── MenubarMenu                 ← Menu
    ├── MenubarTrigger          ← Menubar item
    └── MenubarContent          ← khung Menu
        ├── MenubarItem (MenubarShortcut)
        ├── MenubarCheckboxItem, MenubarRadioGroup + MenubarRadioItem
        ├── MenubarSeparator, MenubarLabel, MenubarGroup
        └── MenubarSub → MenubarSubTrigger + MenubarSubContent`

const COMPARE: readonly ComparisonItem[] = [
  ["menubar", "thanh lệnh kiểu ứng dụng desktop, nhiều nhóm lệnh, mỗi mục mở một menu."],
  ["menu", "một nút mở một danh sách lệnh."],
  ["toolbar", "các nút thao tác bấm ngay, không mở menu."],
  ["navigation-menu", "liên kết điều hướng trang, không phải lệnh."],
]

function FileMenu() {
  return (
    <MenubarMenu>
      <MenubarTrigger>Tệp</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          Tệp mới <MenubarShortcut>⌘N</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>
          Mở… <MenubarShortcut>⌘O</MenubarShortcut>
        </MenubarItem>
        <MenubarSub>
          <MenubarSubTrigger>Xuất ra</MenubarSubTrigger>
          <MenubarSubContent>
            <MenubarItem>PDF</MenubarItem>
            <MenubarItem>PNG</MenubarItem>
            <MenubarItem>SVG</MenubarItem>
          </MenubarSubContent>
        </MenubarSub>
        <MenubarSeparator />
        <MenubarItem>
          In… <MenubarShortcut>⌘P</MenubarShortcut>
        </MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  )
}

function EditMenu() {
  return (
    <MenubarMenu>
      <MenubarTrigger>Sửa</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          Hoàn tác <MenubarShortcut>⌘Z</MenubarShortcut>
        </MenubarItem>
        <MenubarItem disabled>
          Làm lại <MenubarShortcut>⇧⌘Z</MenubarShortcut>
        </MenubarItem>
        <MenubarSeparator />
        <MenubarItem>Cắt</MenubarItem>
        <MenubarItem>Sao chép</MenubarItem>
        <MenubarItem>Dán</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  )
}

function ViewMenu() {
  return (
    <MenubarMenu>
      <MenubarTrigger>Xem</MenubarTrigger>
      <MenubarContent>
        <MenubarCheckboxItem defaultChecked>Thước kẻ</MenubarCheckboxItem>
        <MenubarCheckboxItem>Lưới</MenubarCheckboxItem>
        <MenubarSeparator />
        <MenubarRadioGroup defaultValue="100">
          <MenubarRadioItem value="50">Thu nhỏ 50%</MenubarRadioItem>
          <MenubarRadioItem value="100">Thật 100%</MenubarRadioItem>
          <MenubarRadioItem value="200">Phóng to 200%</MenubarRadioItem>
        </MenubarRadioGroup>
      </MenubarContent>
    </MenubarMenu>
  )
}

export default function MenubarPage() {
  return (
    <ComponentDoc
      slug="menubar"
      status="Stable"
      figmaNodeId="17018-4362"
      description={
        <p>
          Thanh menu lệnh kiểu ứng dụng desktop (Tệp, Sửa, Xem): mỗi mục mở một menu. Dùng cho ứng dụng web nhiều lệnh như
          trình soạn thảo, công cụ thiết kế. Menu mở ra dùng chung phần con với Menu.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>role=&quot;menubar&quot;, mục là menuitem có aria-haspopup và aria-expanded; Tab vào thanh một lần.</li>
          <li>← → chuyển mục (khi menu đang mở thì mở luôn menu bên cạnh); ↓, Enter, Space mở menu; trong menu ↑ ↓; Esc đóng và trả focus về mục.</li>
          <li>Phím tắt hiển thị bằng MenubarShortcut; khai báo phím thật ở nơi xử lý (Menubar không tự gắn phím).</li>
          <li>Không dùng trên mobile: dùng Menu hoặc Drawer.</li>
        </>
      }
      comparison={<ComparisonList current="menubar" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="default" title="Mặc định" note="Figma Menubar size sm: thanh 40, bo radius-md, viền border-secondary, đệm 4, khe 2. Menubar item 32, Text sm Medium text-secondary; hover bg-primary-hover; đang mở bg-active, chữ text-primary.">
            <Menubar>
              <FileMenu />
              <EditMenu />
              <ViewMenu />
              <MenubarMenu>
                <MenubarTrigger disabled>Trợ giúp</MenubarTrigger>
              </MenubarMenu>
            </Menubar>
          </Section>

          <Section level={3} id="md" title="Size md" note="Thanh 48, mục 40, Text md.">
            <Menubar size="md">
              <FileMenu />
              <EditMenu />
              <ViewMenu />
            </Menubar>
          </Section>
        </>
      }
      api={[
        { name: "Menubar", rows: ROOT_PROPS },
        { name: "MenubarTrigger", rows: TRIGGER_PROPS },
        { name: "MenubarContent", rows: CONTENT_PROPS },
      ]}
      shadcnMap={MENUBAR_SHADCN_MAP}
      shadcnDiff={
        <>
          <li>Thêm size sm, md theo Figma. Mục trong menu là phần con của Menu (MenubarItem = MenuItem), cùng size, tone, description.</li>
        </>
      }
      figmaDiff={
        <>
          <li>Menubar item state hover, focused, open, disabled theo tương tác và prop disabled.</li>
          <li>Menu mở ra theo khung Menu (Figma ghi &quot;khung Menu như Menu&quot;).</li>
        </>
      }
    />
  )
}
