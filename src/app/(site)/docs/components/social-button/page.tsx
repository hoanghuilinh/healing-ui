import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { SignInDemo, SizesDemo, ThemesDemo } from "@/components/SocialButtonDemos"
import { docMetadata } from "@/lib/page-metadata"
import { SOCIAL_BUTTON_SHADCN_MAP } from "@/lib/shadcn-map"

export const metadata = docMetadata("/docs/components/social-button")

const BUTTON_PROPS = [
  ["social", "google · facebook · github · apple · figma · dribbble · x", ""],
  ["theme", "brand (màu hãng) · color (nút trắng, logo màu) · gray (nút trắng, logo xám)", "brand"],
  ["size", "md 40 · lg 44", "md"],
  ["iconOnly", "chỉ logo, nút vuông; tên đọc là chữ mặc định hoặc aria-label", "false"],
  ["children", "chữ trên nút", '"Sign in with <hãng>"'],
  ["disabled, onClick…", "như Button", ""],
] as const
const GROUP_PROPS = [
  ["layout", "buttons (dọc, rộng đầy) · icons (ngang, chia đều)", "buttons"],
  ["size", "khe dọc: md 10 · lg 12 (icons luôn 12)", "md"],
  ["aria-label", "tên nhóm", '"Sign in options"'],
] as const
const LOGO_PROPS = [
  ["social", "hãng", ""],
  ["variant", "color · mono (theo màu chữ)", "color"],
] as const

const CODE = `import { SocialButton, SocialButtonGroup } from "@/components/ui/social-button"

<SocialButtonGroup>
  <SocialButton
    social="google"
    theme="color"
    onClick={() => console.log("Đăng nhập bằng Google")}
  />
  <SocialButton
    social="apple"
    theme="color"
    onClick={() => console.log("Đăng nhập bằng Apple")}
  />
</SocialButtonGroup>`

const COMPOSITION = `SocialButtonGroup (role group: layout, size)
└── SocialButton (social, theme, size, iconOnly)
    ├── SocialLogo (aria-hidden)
    └── chữ "Sign in with <hãng>"`

const COMPARE: readonly ComparisonItem[] = [
  ["social-button", "đăng nhập, đăng ký bằng tài khoản Google, Apple, GitHub…"],
  ["button", "mọi hành động khác."],
]

export default function SocialButtonPage() {
  return (
    <ComponentDoc
      slug="social-button"
      status="Stable"
      figmaNodeId="1256-130788"
      description={<p>Nút đăng nhập, đăng ký bằng tài khoản mạng xã hội: logo hãng và chữ &quot;Sign in with …&quot;, ba theme, nhóm dọc hoặc hàng logo.</p>}
      usage={CODE}
      composition={COMPOSITION}
      accessibility={
        <>
          <li>Nút là button; tên là chữ trên nút (chứa chữ hiển thị). iconOnly: tên mặc định &quot;Sign in with &lt;hãng&gt;&quot;, đổi bằng aria-label.</li>
          <li>Logo là trang trí (aria-hidden).</li>
          <li>Nhóm là role group, tên mặc định &quot;Sign in options&quot;; Tab theo thứ tự hiển thị.</li>
          <li>Màu chữ trên nền hãng theo Figma; Dribbble dùng chữ tối như hướng dẫn thương hiệu.</li>
        </>
      }
      comparison={<ComparisonList current="social-button" items={COMPARE} />}
      examples={
        <>
          <Section level={3} id="sign-in" title="Form đăng nhập" note="Nhóm buttons (khe 10) và icons (nút chia đều, khe 12).">
            <SignInDemo />
          </Section>
          <Section level={3} id="themes" title="Theme" note="brand: Google, GitHub trắng; Apple, Figma, X nền đen; Facebook, Dribbble màu hãng. color: nút trắng logo màu. gray: logo xám.">
            <ThemesDemo />
          </Section>
          <Section level={3} id="sizes" title="Size" note="md 40 logo 16, lg 44 logo 20; chỉ logo là nút vuông; disabled mờ 50%.">
            <SizesDemo />
          </Section>
        </>
      }
      api={[
        { name: "SocialButton", rows: BUTTON_PROPS },
        { name: "SocialButtonGroup", rows: GROUP_PROPS },
        { name: "SocialLogo", rows: LOGO_PROPS },
      ]}
      shadcnMap={SOCIAL_BUTTON_SHADCN_MAP}
      shadcnDiff={<li>shadcn không có (ví dụ login block dùng Button outline với SVG tự dán). Tên theo Figma Social button.</li>}
      figmaDiff={
        <>
          <li>showSupportingText=false là iconOnly; accessibleLabel là aria-label.</li>
          <li>Logo một màu của GitHub, Apple, X dùng màu fg-primary thay cho đen cố định, để còn thấy trong chế độ tối.</li>
          <li>Nhóm: style là layout (tránh trùng nghĩa style của React); theme đặt ở từng nút.</li>
        </>
      }
    />
  )
}
