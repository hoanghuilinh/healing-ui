import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import DotsVerticalIcon from "@healing-icons/react/outline/dots-vertical"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"
import PlusIcon from "@healing-icons/react/outline/plus"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { PAGE_HEADER_SHADCN_MAP } from "@/lib/shadcn-map"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/registry/healing/ui/avatar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/healing/ui/breadcrumb"
import { Button } from "@/registry/healing/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/registry/healing/ui/button-group"
import { IconButton } from "@/registry/healing/ui/icon-button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/healing/ui/input-group"
import { Link } from "@/registry/healing/ui/link"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/registry/healing/ui/menu"
import { PageHeader, SectionHeader } from "@/registry/healing/ui/page-header"
import { Tabs, TabsList, TabsTrigger } from "@/registry/healing/ui/tabs"

export const metadata = docMetadata("/docs/components/page-header")

const PROPS_PAGE = [
  ["title", "tiêu đề trang (h1, Text xl Semibold)", ""],
  ["description", "mô tả (Text md text-tertiary); style avatar là email", ""],
  ["breadcrumb", "Breadcrumb trên tiêu đề; màn hẹp thường là Link xs gray quay lại", ""],
  ["avatar", "Avatar 2xl trước tiêu đề (Figma style avatar); có cover hoặc align center thì đứng riêng, dùng Avatar 6xl ring", ""],
  ["cover", "ảnh bìa cao 240 (dưới 768 px là 160): img, Image của Next, hoặc khối có nền; nút đặt sau phần tử đầu tự chọn chỗ bằng absolute", ""],
  ["align", "start · center (avatar, chữ, nút, ô tìm xếp dọc ở giữa)", "start"],
  ["actions", "nút Button sm (tối đa 4); dưới 768 px xuống dưới chữ", ""],
  ["search", "ô tìm sau nhóm nút: rộng 280, dưới 768 px rộng hết hàng", ""],
  ["divider", "kẻ dưới border-secondary", "true"],
  ["titleAs", "h1 · h2 · div", "h1"],
] as const
const PROPS_SECTION = [
  ["title", "tiêu đề khối (h2)", ""],
  ["size", "sm: Text md Semibold · md: Text xl Semibold (màn hẹp Text lg)", "sm"],
  ["description", "mô tả Text sm text-tertiary", ""],
  ["actions", "nút, Button group hoặc ô tìm (Figma type buttons, button-group, search)", ""],
  ["menu", "nút ba chấm góc phải (Figma showDropdownIcon)", ""],
  ["tabs", "Tabs dưới tiêu đề (Figma showTabs); có tabs thì không kẻ dưới", ""],
  ["divider", "kẻ dưới border-secondary", "true"],
  ["titleAs", "h2 · h3 · h4 · div", "h2"],
] as const

const CODE = `import { Button } from "@/components/ui/button"
import { PageHeader, SectionHeader } from "@/components/ui/page-header"

<PageHeader
  title="Thành viên"
  description="Quản lý người trong nhóm và quyền của họ."
  actions={<Button size="sm">Mời thành viên</Button>}
/>
<SectionHeader
  title="Lời mời đang chờ"
  description="Gửi lại hoặc huỷ lời mời."
/>`

const COMPOSITION = `PageHeader (align)
├── cover
├── breadcrumb
├── avatar
├── tiêu đề (h1) và mô tả
├── actions
└── search

SectionHeader (size)
├── tiêu đề (h2) và mô tả
├── actions
├── menu
└── tabs`

const COMPARE: readonly ComparisonItem[] = [
  ["page-header", "đầu trang ứng dụng (h1) và đầu khối trong trang (h2): tiêu đề, mô tả, nút."],
  ["app-bar", "thanh đầu màn hình ứng dụng di động (quay lại, tiêu đề giữa)."],
  ["card", "khung chứa một khối nội dung, có header riêng."],
]

const SEARCH = (label: string) => (
  <InputGroup size="sm" className="tablet:w-70">
    <InputGroupAddon>
      <MagnifierIcon />
    </InputGroupAddon>
    <InputGroupInput type="search" aria-label={label} placeholder="Tìm kiếm" />
  </InputGroup>
)

export default function PageHeaderPage() {
  return (
    <ComponentDoc
      slug="page-header"
      status="Stable"
      figmaNodeId="1239-122640"
      description={
        <p>
          Đầu trang ứng dụng (PageHeader, h1) và đầu một khối trong trang (SectionHeader, h2): tiêu đề, mô tả, nút hành động,
          breadcrumb, ảnh bìa, ô tìm, menu, tabs và kẻ dưới. Dưới 768 px nút xuống dưới chữ.
        </p>
      }
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Mỗi trang một PageHeader chứa h1; SectionHeader là h2 (titleAs đổi cấp khi lồng sâu hơn). Thứ tự heading không nhảy cấp.</li>
          <li>Breadcrumb, Tabs, Menu trong header theo luật của chúng; nút ba chấm cần accessibleLabel nói rõ khối (Thêm thao tác cho Lời mời).</li>
          <li>Ô tìm có aria-label; nút hành động có tên rõ.</li>
          <li>Ảnh bìa chỉ để trang trí và ảnh hồ sơ đứng cạnh tên thì để alt rỗng: tên đã đọc ở tiêu đề.</li>
        </>
      }
      comparison={<ComparisonList current="page-header" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="page" title="Page header" note="style simple: breadcrumb, tiêu đề, mô tả, nút. style avatar: Avatar 2xl, email. Ô tìm ở search (showSearch), đứng sau nhóm nút. Màn hẹp: breadcrumb thành Link quay lại.">
            <div className="flex w-full flex-col gap-6xl">
              <PageHeader
                titleAs="div"
                breadcrumb={
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#page">Cài đặt</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Thành viên</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                }
                title="Thành viên"
                description="Quản lý người trong nhóm và quyền của họ."
                actions={
                  <>
                    <Button size="sm" hierarchy="secondary">Xuất CSV</Button>
                    <Button size="sm" hierarchy="secondary">Nhập</Button>
                    <Button size="sm" iconLeading={<PlusIcon />}>Mời thành viên</Button>
                  </>
                }
              />
              <PageHeader
                titleAs="div"
                avatar={
                  <Avatar size="2xl">
                    <AvatarFallback>HL</AvatarFallback>
                  </Avatar>
                }
                title="Hoàng Linh"
                description="linh@healing.vn"
                search={SEARCH("Tìm trong hồ sơ")}
              />
              <div className="w-full max-w-[393px]">
                <PageHeader
                  titleAs="div"
                  breadcrumb={
                    <Link
                      size="xs"
                      hierarchy="gray"
                      href="#page"
                      iconLeading={
                        <ArrowLeftIcon className="rtl:-scale-x-100" />
                      }
                    >
                      Quay lại Cài đặt
                    </Link>
                  }
                  title="Thành viên"
                  description="Quản lý người trong nhóm và quyền của họ."
                  actions={<Button size="sm">Mời thành viên</Button>}
                />
              </div>
            </div>
          </Section>
          <Section level={3} id="cover" title="Ảnh bìa" note='cover là ảnh bìa trên cùng (Figma style banner-*): 240, dưới 768 px là 160. Avatar 6xl ring đè lên ảnh bìa, dưới 768 px tự về 96. align="center" xếp mọi thứ ở giữa. Header tự chừa lề hai bên nên đặt sát mép vùng nội dung, không nằm trong phần đệm của trang.'>
            <div className="flex w-full flex-col gap-6xl">
              <div className="rounded-2xl border border-secondary">
                <PageHeader
                  titleAs="div"
                  divider={false}
                  className="pb-4xl"
                  // eslint-disable-next-line @next/next/no-img-element -- ảnh mẫu svg tĩnh
                  cover={<img src="/examples/landscape.svg" alt="" />}
                  avatar={
                    <Avatar size="6xl" ring>
                      <AvatarImage src="/examples/avatar-2.svg" alt="" />
                      <AvatarFallback>LH</AvatarFallback>
                      <AvatarBadge status="verified" />
                    </Avatar>
                  }
                  title="Lan Hương"
                  description="Nhà thiết kế sản phẩm, Đà Nẵng"
                  actions={
                    <>
                      <Button size="sm" hierarchy="secondary">Nhắn tin</Button>
                      <Button size="sm">Theo dõi</Button>
                    </>
                  }
                />
              </div>
              <div className="rounded-2xl border border-secondary">
                <PageHeader
                  titleAs="div"
                  align="center"
                  divider={false}
                  className="pb-4xl"
                  cover={<div style={{ backgroundImage: "var(--gradient-brand-800-600-45deg)" }} />}
                  avatar={
                    <Avatar size="6xl" shape="rounded">
                      <AvatarFallback placeholder="company" />
                    </Avatar>
                  }
                  title="Xưởng gốm Nắng"
                  description="Lớp làm gốm cuối tuần, 248 thành viên."
                  actions={
                    <>
                      <Button size="sm" hierarchy="secondary">Cài đặt</Button>
                      <Button size="sm" iconLeading={<PlusIcon />}>Mời thành viên</Button>
                    </>
                  }
                  search={SEARCH("Tìm thành viên")}
                />
              </div>
            </div>
          </Section>
          <Section level={3} id="section" title="Section header" note="size sm (Text md) và md (Text xl). type buttons, button-group, search là phần actions; menu ba chấm góc phải; tabs dưới tiêu đề.">
            <div className="flex w-full flex-col gap-6xl">
              <SectionHeader
                titleAs="div"
                title="Lời mời đang chờ"
                description="Gửi lại hoặc huỷ lời mời."
                actions={
                  <>
                    <Button size="sm" hierarchy="secondary">Huỷ tất cả</Button>
                    <Button size="sm">Gửi lại</Button>
                  </>
                }
                menu={
                  <Menu>
                    <MenuTrigger render={<IconButton size="xs" hierarchy="tertiary" icon={<DotsVerticalIcon />} accessibleLabel="Thêm thao tác cho Lời mời" />} />
                    <MenuContent>
                      <MenuItem>Sao chép liên kết mời</MenuItem>
                      <MenuItem>Tải danh sách</MenuItem>
                    </MenuContent>
                  </Menu>
                }
              />
              <SectionHeader
                titleAs="div"
                size="md"
                title="Báo cáo"
                description="Số liệu 30 ngày gần nhất."
                actions={
                  <ButtonGroup aria-label="Khoảng thời gian">
                    <ButtonGroupItem>7 ngày</ButtonGroupItem>
                    <ButtonGroupItem>30 ngày</ButtonGroupItem>
                    <ButtonGroupItem>12 tháng</ButtonGroupItem>
                  </ButtonGroup>
                }
              />
              <SectionHeader titleAs="div" title="Tệp" description="Tài liệu dùng chung của nhóm." actions={SEARCH("Tìm tệp")} />
              <SectionHeader
                titleAs="div"
                title="Dự án"
                tabs={
                  <Tabs defaultValue="all">
                    <TabsList type="line">
                      <TabsTrigger value="all">Tất cả</TabsTrigger>
                      <TabsTrigger value="mine">Của tôi</TabsTrigger>
                      <TabsTrigger value="archived">Lưu trữ</TabsTrigger>
                    </TabsList>
                  </Tabs>
                }
              />
            </div>
          </Section>
        </>
      }
      api={[
        { name: "PageHeader", rows: PROPS_PAGE },
        { name: "SectionHeader", rows: PROPS_SECTION },
      ]}
      shadcnMap={PAGE_HEADER_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có (Blocks tự ghép). Healing theo Figma Page header, Section header (Atlassian Page header, Ant PageHeader).</li>}
      figmaDiff={
        <>
          <li>Page header và Section header chung một file (cùng khung, khác cấp heading và cỡ chữ).</li>
          <li>breakpoint desktop, mobile tự đổi theo màn (768 px); không là prop.</li>
          <li>style avatar, banner-avatar, banner-avatar-centered, banner-simple, banner-simple-centered không là prop: do có avatar, cover hay không và align quyết định. showBreadcrumbs, showActions, showSearch, showTabs là có hay không slot tương ứng.</li>
        </>
      }
    />
  )
}
