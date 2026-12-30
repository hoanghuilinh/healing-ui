import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"
import PlusIcon from "@healing-icons/react/outline/plus"
import TrashIcon from "@healing-icons/react/outline/trash"

import { ComparisonList, type ComparisonItem } from "@/components/ComparisonList"
import { ComponentDoc } from "@/components/ComponentDoc"
import { Section } from "@/components/DocSection"
import { docMetadata } from "@/lib/page-metadata"
import { BUTTON_SHADCN_MAP } from "@/lib/shadcn-map"
import { Button } from "@/registry/healing/ui/button"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

export const metadata = docMetadata("/docs/components/button")

const ON_SURFACE = [
  ["primary", "Hành động chính; mỗi màn hình một nút."],
  [
    "primary-neutral",
    "Nhấn mạnh như primary nhưng màu trung tính, tự đảo theo chế độ sáng tối.",
  ],
  ["secondary", "Hành động phụ mặc định."],
  ["secondary-brand", "Hành động phụ có nhấn theo thương hiệu."],
  ["secondary-subtle", "Hành động phụ nhẹ, không viền."],
  ["tertiary", "Hành động ít quan trọng, dạng ghost."],
  ["tertiary-brand", 'Ghost màu brand: thanh công cụ, "Xem tất cả".'],
  ["elevated", "Nút trắng nổi trên bản đồ, canvas, nội dung cuộn."],
] as const

const DANGER = ["primary", "secondary", "secondary-subtle", "tertiary"] as const
const SIZES = ["2xs", "xs", "sm", "md", "lg", "xl"] as const
const TACTILE_TONES = ["default", "neutral", "success", "danger"] as const

const PROPS = [
  [
    "hierarchy",
    "primary · primary-neutral · secondary · secondary-brand · secondary-subtle · tertiary · tertiary-brand · elevated · glass · overlay · overlay-light · overlay-ghost · tactile",
    "primary",
  ],
  [
    "tone",
    "default · danger (chỉ primary, secondary, secondary-subtle, tertiary, tactile) · neutral · success (chỉ tactile)",
    "default",
  ],
  ["size", "2xs · xs · sm · md · lg · xl", "md (Figma 2xs)"],
  ["iconLeading, iconTrailing", "ReactNode: truyền icon là hiện; màu theo hierarchy, muốn màu khác thì đặt class màu ngay trên icon", "không có"],
  ["loading", "boolean: spinner, chặn bấm, vẫn giữ focus", "false"],
  ["loadingLabel", "string: chữ khi loading, cũng là tên đọc", '"Loading..."'],
  ["showLoadingText", "boolean: false thì chỉ còn spinner", "true"],
  ["disabled", "boolean", "false"],
  ["type", '"button" · "submit" · "reset"', '"button"'],
] as const

const CODE = `import { Button } from "@/components/ui/button"
import TrashIcon from "@healing-icons/react/outline/trash"

<Button hierarchy="secondary" tone="danger" iconLeading={<TrashIcon />}>
  Delete project
</Button>`

// Mục So sánh: theo dòng "Không dùng khi" trong description Figma và trang so sánh Button.
const COMPARE: readonly ComparisonItem[] = [
  ["button", "thực hiện một hành động (lưu, gửi, tạo, mở)."],
  ["icon-button", "nút chỉ có icon, kể cả nút đóng lớp phủ (icon x); bắt buộc có tên đọc."],
  ["link", "điều hướng sang trang khác; chữ có gạch chân, đúng thẻ a."],
  ["button-group", "nhóm nút liền nhau cùng ngữ cảnh (thanh công cụ, phân trang)."],
  ["toggle", "nút bật tắt một trạng thái (in đậm, tắt tiếng); aria-pressed."],
  ["toggle-group", "chọn một hoặc nhiều trong nhóm lựa chọn (căn trái, giữa, phải)."],
]

export default function ButtonPage() {
  return (
    <ComponentDoc
      slug="button"
      status="Stable"
      figmaNodeId="3287-427074"
      description={
        <p>
          Nút bấm cho hành động. Điều hướng sang trang khác dùng Link; đóng lớp
          phủ dùng Close button; nút chỉ có icon dùng Icon button.
         Kích thước mặc định trong code là <code className="font-mono">md</code> (Figma để 2xs vì kéo từ Assets ra).
        </p>
      }
      usage={CODE}
      accessibility={
        <>
          <li>
                  Thẻ button, mặc định type=&quot;button&quot; để không tự gửi form;
                  nút gửi form ghi type=&quot;submit&quot;.
                </li>
                <li>Enter, Space kích hoạt. Focus ring hiện khi dùng bàn phím.</li>
                <li>
                  loading: aria-busy, vẫn giữ focus, tên đọc đổi thành loadingLabel.
                </li>
                <li>
                  Bấm bằng bàn phím mà nút bị khoá thì nút giữ focus (aria-disabled) tới khi người dùng đi chỗ khác; nút biến mất
                  (xoá dòng, đóng thông báo) thì focus sang phần tử kế bên, không rơi về đầu trang. Có chỗ hợp hơn, ví dụ ô nhập sau
                  khi gửi, thì tự chuyển focus trong onClick: chỗ bạn chọn được giữ.
                </li>
                <li>
                  Icon chỉ để trang trí (ẩn với trình đọc màn hình); tên nút là chữ
                  hiển thị.
                </li>
                <li>active chỉ là phản hồi khi nhấn; nút bật tắt dùng Toggle.</li>
                <li>
                  Nút hẹp hơn chữ (w-full trong khung hẹp, hoặc className=&quot;min-w-0 shrink&quot; trong một hàng)
                  thì chữ có dấu ba chấm, icon vẫn đủ, tên đọc vẫn là cả câu. Nhãn nên ngắn, một đến ba chữ.
                </li>
        </>
      }
      examples={
        <>
            <Section level={3}
              id="hierarchy"
              title="Hierarchy"
              note="Rê chuột, nhấn và dùng phím Tab để xem hover, active, focus."
            >
              <ul className="grid gap-xl tablet:grid-cols-2">
                {ON_SURFACE.map(([h, note]) => (
                  <li key={h} className="flex flex-col items-start gap-sm">
                    <Button hierarchy={h} iconLeading={<PlusIcon />}>
                      New project
                    </Button>
                    <p className="text-sm text-tertiary">
                      <code className="font-mono text-secondary">{h}</code>: {note}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section level={3}
              id="on-media"
              title="Trên ảnh, video, nội dung cuộn"
              note="overlay mặc định cho mọi ảnh; overlay-light cho ảnh sáng; overlay-ghost chỉ trên lớp phủ tối có sẵn; glass cho thanh nổi trên nội dung cuộn."
            >
              <div className="grid gap-xl tablet:grid-cols-2">
                <div className="flex flex-wrap items-center gap-md rounded-xl bg-(image:--gradient-neutral-900-600-45deg) p-3xl">
                  <Button hierarchy="overlay" iconLeading={<PlusIcon />}>
                    overlay
                  </Button>
                  <Button hierarchy="overlay-ghost">overlay-ghost</Button>
                </div>
                <div className="flex flex-wrap items-center gap-md rounded-xl bg-(image:--gradient-neutral-50-200-180deg) p-3xl">
                  <Button hierarchy="overlay-light" iconLeading={<PlusIcon />}>
                    overlay-light
                  </Button>
                  <Button hierarchy="glass">glass</Button>
                </div>
              </div>
            </Section>

            <Section level={3}
              id="tone"
              title="Tone danger"
              note="Hành động phá huỷ. Nhãn nói rõ hậu quả, lặp lại động từ của tiêu đề hộp thoại."
            >
              <div className="flex flex-wrap items-center gap-md">
                {DANGER.map((h) => (
                  <Button
                    key={h}
                    hierarchy={h}
                    tone="danger"
                    iconLeading={<TrashIcon />}
                  >
                    Delete
                  </Button>
                ))}
              </div>
            </Section>

            <Section level={3}
              id="tactile"
              title="Tactile"
              note="Nút nổi khối kiểu đồ vật thật (Figma Tactile button): viên thuốc, đốm sáng lớn dần khi hover, lún xuống khi nhấn. Dùng cho một hành động nổi bật trên trang giới thiệu, onboarding, thẻ khuyến mãi; không dùng trong form hay bảng. tone chọn màu: default (brand), neutral, success, danger."
            >
              <div className="flex flex-wrap items-center gap-md">
                {TACTILE_TONES.map((t) => (
                  <Button key={t} hierarchy="tactile" tone={t} iconLeading={<PlusIcon />}>
                    {t}
                  </Button>
                ))}
              </div>
              <div className="mt-xl flex flex-wrap items-end gap-md">
                {SIZES.map((s) => (
                  <Button key={s} hierarchy="tactile" size={s}>
                    {s}
                  </Button>
                ))}
              </div>
            </Section>

            <Section level={3}
              id="size"
              title="Size"
              note="Cùng chiều cao với Input, Select cùng size. Full-width chỉ dùng từ md trở lên."
            >
              <div className="flex flex-wrap items-end gap-md">
                {SIZES.map((s) => (
                  <Button
                    key={s}
                    size={s}
                    hierarchy="secondary"
                    iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </Section>

            <Section level={3}
              id="state"
              title="Disabled, loading"
              note="disabled chỉ khi điều kiện chưa đủ và có lý do ở gần nút. loading vẫn giữ focus, tên đọc là loadingLabel. Nút Publish dùng focusableWhenDisabled: vẫn Tab tới được và trình đọc màn hình đọc lý do (aria-describedby)."
            >
              <div className="flex flex-wrap items-center gap-md">
                <Button disabled>Save changes</Button>
                <Button hierarchy="secondary" disabled>
                  Cancel
                </Button>
                <Button loading>Save changes</Button>
                <Button hierarchy="secondary" loading loadingLabel="Saving...">
                  Save changes
                </Button>
                <Button
                  hierarchy="secondary"
                  loading
                  showLoadingText={false}
                  loadingLabel="Saving"
                >
                  Save
                </Button>
              </div>
              <div className="flex flex-col items-start gap-xs">
                <Button disabled focusableWhenDisabled aria-describedby="publish-reason">
                  Publish
                </Button>
                <p id="publish-reason" className="text-sm text-tertiary">
                  Cần thêm ảnh bìa trước khi đăng.
                </p>
              </div>
            </Section>

            <Section level={3}
              id="radius-mode"
              title="Mode ultra-rounded"
              note='Đặt data-radius="ultra-rounded" trên khung chứa: mọi nút bên trong thành hình viên thuốc (token --button-radius-* đổi thành 9999px). Thẻ, hộp thoại không đổi. Một nút lẻ cần bo tròn: thêm className="rounded-full".'
            >
              <div
                data-radius="ultra-rounded"
                className="flex flex-wrap items-center gap-md"
              >
                <Button iconLeading={<PlusIcon />}>New project</Button>
                <Button hierarchy="secondary">Cancel</Button>
                <Button
                  hierarchy="secondary"
                  tone="danger"
                  iconLeading={<TrashIcon />}
                >
                  Delete
                </Button>
              </div>
            </Section>

            <Section level={3}
              id="link"
              title="Link có hình nút"
              note="Truyền render là thẻ có href (a, Link của Next): Button thành link thật, đúng vai trò, bấm giữa mở tab mới, icon giữ nguyên chỗ. Trong trang server cần gắn thẳng lên thẻ a thì dùng buttonVariants, icon trong đó có data-slot button-icon để nhận màu như trong Button."
            >
              <div className="flex flex-wrap items-center gap-md">
                <Button
                  hierarchy="secondary"
                  iconTrailing={<ArrowRightIcon className="rtl:-scale-x-100" />}
                  render={<a href="#hierarchy" />}
                >
                  Xem các hierarchy
                </Button>
                <a href="#size" className={buttonVariants({ hierarchy: "tertiary" })}>
                  <span className="px-xxs">Xem các size</span>
                  <ArrowRightIcon data-slot="button-icon" aria-hidden className="rtl:-scale-x-100" />
                </a>
              </div>
            </Section>

        </>
      }
      comparison={<ComparisonList current="button" items={COMPARE} />}
      api={[{ name: "Button", rows: PROPS }]}
      shadcnDiff={
        <>
          <li>
            Kiểu dáng tách thành hierarchy (mức nhấn mạnh, 13 giá trị theo Figma, gồm tactile) và tone (default, danger; tactile thêm neutral, success) thay cho
            variant: có được nút phụ màu đỏ nhẹ (secondary, secondary-subtle, tertiary + danger), shadcn chỉ có nút đỏ đậm.
          </li>
          <li>
            6 size 2xs đến xl, cùng chiều cao với Input, Select cùng size. Nút chỉ có icon là component riêng Icon
            button vì bắt buộc có tên đọc (accessibleLabel).
          </li>
          <li>
            Icon qua prop iconLeading, iconTrailing thay cho data-icon trên icon con: khoảng cách và cỡ icon luôn đúng
            token, cùng tên property Figma.
          </li>
          <li>loading có sẵn: aria-busy, chặn bấm, giữ focus, loadingLabel; không phải tự đặt Spinner vào children.</li>
          <li>Đang đứng ở nút bằng bàn phím mà nút bị khoá hay biến mất thì focus được giữ hoặc chuyển sang phần tử kế bên; với shadcn, trình duyệt bỏ focus.</li>
          <li>Con trỏ bàn tay có sẵn (Tailwind v4 mặc định là mũi tên); không cần cấu hình thêm.</li>
          <li>Bo tròn theo mode ultra-rounded cho cả vùng; nút lẻ vẫn dùng className=&quot;rounded-full&quot;.</li>
        </>
      }
      shadcnMap={BUTTON_SHADCN_MAP}
    />
  )
}
