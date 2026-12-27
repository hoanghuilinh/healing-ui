import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import MagnifierIcon from "@healing-icons/react/outline/magnifier"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/registry/healing/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/healing/ui/breadcrumb"
import { Button } from "@/registry/healing/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/healing/ui/input-group"
import { Link } from "@/registry/healing/ui/link"
import { PageHeader } from "@/registry/healing/ui/page-header"

/** Trang thử của tests/page-header.spec.ts: mọi kiểu Page header của Figma, đủ breadcrumb, nút, ô tìm. */

// eslint-disable-next-line @next/next/no-img-element -- ảnh mẫu tĩnh, không cần tối ưu
const COVER = <img src="/examples/landscape.svg" alt="" />

const TRAIL = (
  <>
    <Breadcrumb className="max-tablet:hidden">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    <Link size="xs" hierarchy="gray" href="#home" className="tablet:hidden">
      <ArrowLeftIcon aria-hidden />
      Back to Settings
    </Link>
  </>
)

const LONG_LINK = (
  <Link size="xs" hierarchy="gray" href="#home">
    <ArrowLeftIcon aria-hidden />
    Back to all members of the Donaudampfschifffahrtsgesellschaft
  </Link>
)

const ACTIONS = (
  <>
    <Button size="sm" hierarchy="secondary">
      Export
    </Button>
    <Button size="sm" hierarchy="secondary">
      Invite
    </Button>
    <Button size="sm">Add member</Button>
  </>
)

const SEARCH = (
  <InputGroup size="sm">
    <InputGroupAddon>
      <MagnifierIcon />
    </InputGroupAddon>
    <InputGroupInput
      type="search"
      aria-label="Search members"
      placeholder="Search"
    />
  </InputGroup>
)

const PHOTO = (
  <Avatar size="6xl" ring>
    <AvatarImage src="/examples/avatar-2.svg" alt="" />
    <AvatarFallback>LH</AvatarFallback>
    <AvatarBadge status="verified" />
  </Avatar>
)

const TEXT = {
  titleAs: "div",
  title: "Lana Harris",
  description:
    "Product designer. This sentence is long enough to wrap to a second line on a phone.",
  breadcrumb: TRAIL,
  actions: ACTIONS,
  search: SEARCH,
} as const

const CASES: Record<string, React.ReactNode> = {
  simple: <PageHeader {...TEXT} />,
  avatar: (
    <PageHeader
      {...TEXT}
      avatar={
        <Avatar size="2xl">
          <AvatarFallback>LH</AvatarFallback>
        </Avatar>
      }
    />
  ),
  centered: <PageHeader {...TEXT} align="center" />,
  "centered avatar": <PageHeader {...TEXT} align="center" avatar={PHOTO} />,
  banner: <PageHeader {...TEXT} cover={COVER} />,
  "banner centered": <PageHeader {...TEXT} cover={COVER} align="center" />,
  "banner avatar": <PageHeader {...TEXT} cover={COVER} avatar={PHOTO} />,
  "banner avatar centered": (
    <PageHeader {...TEXT} cover={COVER} avatar={PHOTO} align="center" />
  ),
  // Tiêu đề một chữ, không breadcrumb: chữ vẫn xuống dưới ảnh ở màn hẹp, không chen lên cạnh ảnh.
  "banner avatar short": (
    <PageHeader titleAs="div" title="Olivia" cover={COVER} avatar={PHOTO} />
  ),
  "banner avatar long link": (
    <PageHeader {...TEXT} breadcrumb={LONG_LINK} cover={COVER} avatar={PHOTO} />
  ),
  "banner avatar centered long link": (
    <PageHeader
      {...TEXT}
      breadcrumb={LONG_LINK}
      cover={COVER}
      avatar={PHOTO}
      align="center"
    />
  ),
  "banner bare": (
    <PageHeader
      titleAs="div"
      title="Workspace"
      divider={false}
      cover={<div className="bg-brand-solid" />}
    />
  ),
  "banner button": (
    <PageHeader
      titleAs="div"
      title="Workspace"
      cover={
        <>
          {COVER}
          <Button
            size="xs"
            hierarchy="overlay"
            className="absolute end-xl bottom-xl"
          >
            Change cover
          </Button>
        </>
      }
      avatar={
        <a href="#logo" aria-label="Change logo">
          <Avatar size="6xl" shape="rounded">
            <AvatarFallback placeholder="company" />
          </Avatar>
        </a>
      }
    />
  ),
  // Ảnh hồ sơ 6xl trên điện thoại phải y như hai ảnh 5xl này.
  "photos 5xl": (
    <div className="flex gap-3xl px-4xl">
      <Avatar size="5xl" ring>
        <AvatarImage src="/examples/avatar-2.svg" alt="" />
        <AvatarFallback>LH</AvatarFallback>
        <AvatarBadge status="verified" />
      </Avatar>
      <Avatar size="5xl" shape="rounded">
        <AvatarFallback placeholder="company" />
      </Avatar>
    </div>
  ),
  "banner avatar rtl": (
    <div dir="rtl">
      <PageHeader {...TEXT} cover={COVER} avatar={PHOTO} />
    </div>
  ),
  "banner avatar centered rtl": (
    <div dir="rtl">
      <PageHeader {...TEXT} cover={COVER} avatar={PHOTO} align="center" />
    </div>
  ),
}

export default function PageHeaderReview() {
  return (
    <div className="flex flex-col gap-8xl py-4xl">
      <h1 className="px-4xl text-lg font-semibold text-primary">Page header</h1>
      {Object.entries(CASES).map(([name, header]) => (
        <section key={name} data-case={name} aria-label={name}>
          {header}
        </section>
      ))}
    </div>
  )
}
