// Bảng đổi shadcn (bản Base UI) sang Healing UI cho từng component, hiện bằng <ShadcnMap>.
// Nguồn: trang so sánh của A11 bước 1 đến 3 (Linh duyệt). Thêm component mới: thêm một hằng ở đây.

/** [cách viết shadcn, cách viết Healing UI, ghi chú] */
export type ShadcnMapRow = readonly [string, string, string?]

/** Button: shadcn variant gộp mức nhấn mạnh và màu nguy hiểm; Healing tách hierarchy và tone (theo Figma). */
export const BUTTON_SHADCN_MAP: readonly ShadcnMapRow[] = [
  ['variant="default"', 'hierarchy="primary"', "Mặc định của cả hai"],
  ['variant="outline"', 'hierarchy="secondary"', "Nền trắng, viền"],
  ['variant="secondary"', 'hierarchy="secondary-subtle"', "Nền xám nhạt, không viền"],
  ['variant="ghost"', 'hierarchy="tertiary"', "Chỉ hiện nền khi hover"],
  ['variant="destructive"', 'hierarchy="primary" tone="danger"', "Healing có thêm nút đỏ nhẹ: secondary, secondary-subtle, tertiary + danger"],
  ['variant="link"', "<Link>", "Dùng component Link (chữ có gạch chân, đúng thẻ a)"],
  ['size="default"', 'size="md"', "Healing có 6 cỡ 2xs đến xl, cùng chiều cao với Input, Select"],
  ['size="icon" | "icon-sm" | …', "<IconButton>", "Nút chỉ có icon tách riêng vì bắt buộc có tên đọc (accessibleLabel)"],
  ['<Icon data-icon="inline-start" />', "iconLeading={<Icon />}", "Prop riêng: khoảng cách và cỡ icon luôn đúng token"],
  ["<Spinner /> trong children", "loading", "Có sẵn aria-busy, chặn bấm, giữ focus, loadingLabel"],
  ['className="rounded-full"', 'data-radius="ultra-rounded" trên khung chứa', "Bo tròn mọi nút trong vùng theo mode Figma; nút lẻ vẫn dùng được rounded-full"],
]
