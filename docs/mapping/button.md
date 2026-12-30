# Button: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Button 3287:427074](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=3287-427074) ngày 11/12/2026: 576 biến thể, mặc định `size=2xs, hierarchy=primary, state=default, tone=default`. Linh duyệt 11/12/2026 (mặc định `md`, bỏ prop `show*`). Figma đã sửa FB-18 đến FB-21 (CS-017); FB-22 đóng: không phải lỗi (xem mục Màu). Code: `registry/healing/ui/button.tsx`, style `button-variants.tsx`, trang `/docs/button`.

## API

```tsx
<Button size="md" hierarchy="secondary" tone="danger" iconLeading={<IconTrash />}>
  Delete project
</Button>
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `size` 2xs · xs · sm · md · lg · xl | VARIANT | `size?: "2xs" \| "xs" \| "sm" \| "md" \| "lg" \| "xl"` | Mặc định code `md` (Figma mặc định 2xs chỉ vì kéo từ Assets ra là cỡ nhỏ nhất; description ghi "thường dùng md"). Lệch có chủ đích, ghi trong docs |
| `hierarchy` primary · primary-neutral · secondary · secondary-brand · secondary-subtle · tertiary · tertiary-brand · elevated · glass · overlay · overlay-light · overlay-ghost | VARIANT | `hierarchy?:` union 12 giá trị, đúng thứ tự Figma | Mặc định `primary` như Figma |
| Set riêng Tactile button (18407:1298): `size` 2xs đến xl, `color` brand · gray · green · red | VARIANT | `hierarchy="tactile"`, `tone` default · neutral · success · danger → `data-tactile-tone` | Gộp theo bảng mapping (chỉ khác hình). Thêm 17/12/2026, Claude tự duyệt theo A13 |
| `tone` default · danger | VARIANT | `tone?: "default" \| "danger"` | danger chỉ có ở primary, secondary, secondary-subtle, tertiary: TypeScript báo lỗi khi ghép sai (union có điều kiện) |
| `state` default · hover · focused · active | VARIANT | CSS: `hover:`, `focus-visible:`, `active:` | Không thành prop (B3) |
| `state` disabled | VARIANT | `disabled?: boolean` | Thẻ `<button disabled>`; Base UI `focusableWhenDisabled` khi cần giải thích lý do (description: "ưu tiên để bấm được rồi báo lỗi"). Đang đứng ở nút bằng bàn phím thì giữ focus (`aria-disabled`) tới khi đi chỗ khác; nút biến mất sau khi bấm thì focus sang điểm dừng kế bên (`lib/tab-stops`, 26/12/2026) |
| `state` loading | VARIANT | `loading?: boolean` | `aria-busy="true"`, chặn bấm; hiện `spinner` thay icon trái |
| `label` | TEXT | `children` | Nội dung chính (B3) |
| `showIconLeading` + `iconLeading` | BOOLEAN + INSTANCE_SWAP | `iconLeading?: ReactNode` | Truyền icon là hiện, không cần prop `show*` riêng (B3 cho phép) |
| `showIconTrailing` + `iconTrailing` | BOOLEAN + INSTANCE_SWAP | `iconTrailing?: ReactNode` | Như trên |
| `showLoadingText` | BOOLEAN | `showLoadingText?: boolean` (mặc định `true`) | `false`: chỉ còn spinner, tên đọc là `loadingLabel` |
| `loadingLabel` | TEXT | `loadingLabel?: string` (mặc định "Loading...") | Dùng làm chữ khi loading và tên truy cập |
| (không có) | | `render`, `buttonVariants` | Link có hình nút: `<Button render={<a href="…" />}>` hoặc `<Link>` của Next. `Button` của Base UI chỉ nhận thẻ `button` (thẻ `a` là báo lỗi console), nên `button-root.tsx` thấy thẻ có `href` thì dựng link thật, không gắn `type`, `role="button"`; `disabled` thành `aria-disabled` và bỏ thao tác bấm. Icon button, Social button, FAB dùng chung. `buttonVariants` ở file riêng không "use client" để trang server gắn thẳng lên thẻ `a` |

Không có prop `fullWidth`: dùng `className="w-full"` (description: chỉ từ md trở lên).

## Kích thước (biến đã gắn)

| size | Cao | Padding x / y | Khoảng cách | Bo góc | Chữ | Icon |
|---|---|---|---|---|---|---|
| 2xs | 28 | `--button-padding-x-2xs` / `-y-2xs` | `--spacing-xs` | `--button-radius-sm` | Text sm/Semibold | 16 |
| xs | 32 | `--button-padding-x-xs` / `-y-xs` | `--spacing-xs` | `--button-radius-md` | Text sm/Semibold | 16 |
| sm | 36 | `--button-padding-x-sm` / `-y-sm` | `--spacing-xs` | `--button-radius-md` | Text sm/Semibold | 20 |
| md | 40 | `--button-padding-x-md` / `-y-md` | `--spacing-xs` | `--button-radius-lg` | Text sm/Semibold | 20 |
| lg | 44 | `--button-padding-x-lg` / `-y-lg` | `--spacing-sm` | `--button-radius-xl` | Text md/Semibold | 20 |
| xl | 48 | `--button-padding-x-xl` / `-y-xl` | `--spacing-sm` | `--button-radius-xl` | Text md/Semibold | 20 |

Biến `Button/padding-*`, `Button/radius-*` nằm ở 4.1 Spacing, 4.2 Radius (không thuộc 4.7 Button đã Archive), đã có trong `dimension.css`, `radius.css`; mode Ultra rounded của 4.2 cho nút bo tròn. Chữ có thêm `labelWrapper` padding 2 px hai bên (biến đã gắn). Chiều cao do padding + cao dòng tạo ra, code đặt thêm `h-(--control-height-*)` cho chắc (cùng cao với Input, Select cùng size).

## Màu và style theo hierarchy (size md)

| hierarchy + tone | Nền (hover / active) | Viền | Bóng | Chữ | Focus |
|---|---|---|---|---|---|
| primary | `bg-brand-solid` (`_hover` / `_pressed`) | gradient `--gradient-skeuomorphic-border` 2 px | `shadow-xs-skeuomorphic` | `text-on-brand-solid` | `shadow-focus-ring-shadow-xs-skeuomorphic` |
| primary + danger | `bg-error-solid` (`_hover` / `_pressed`) | như trên | như trên | `text-white` | `shadow-focus-ring-error-shadow-xs-skeuomorphic` |
| primary-neutral | `bg-inverse-solid` (`_hover` / `_pressed`) | như trên | như trên | `text-primary-on-inverse` | `shadow-focus-ring-shadow-xs-skeuomorphic` |
| secondary | `bg-primary` (`bg-primary-hover` / `_pressed`) | `border-primary` 1 px | `shadow-xs-skeuomorphic` | `text-secondary` | như primary |
| secondary + danger | `bg-primary` (`bg-error-primary` / `bg-error-secondary`) | `border-error-subtle` | như trên | `text-error-primary` | error |
| secondary-brand | `bg-brand-primary` (`bg-brand-secondary` / `_pressed`) | `border-brand-subtle` | như trên | `text-brand-secondary` | như primary |
| secondary-subtle | `bg-tertiary` (`_hover` / `_pressed`) | không | không | `text-secondary` | `shadow-focus-ring` |
| secondary-subtle + danger | `bg-error-primary` (`bg-error-secondary` / `_pressed`) | không | không | `text-error-primary` | `shadow-focus-ring-error` |
| tertiary | trong suốt (`bg-primary-hover` / `_pressed`) | không | không | `text-tertiary` | `shadow-focus-ring` |
| tertiary + danger | trong suốt (`bg-error-primary` / `bg-error-secondary`) | không | không | `text-error-primary` | `shadow-focus-ring-error` |
| tertiary-brand | trong suốt (`bg-brand-primary` / `bg-brand-secondary`) | không | không | `text-brand-secondary` | `shadow-focus-ring` |
| elevated | `bg-primary` (`_hover` / `_pressed`) | `border-secondary` | `shadow-md` (hover `shadow-lg`) | `text-secondary` | `shadow-focus-ring-shadow-sm` |
| glass | `bg-alpha-white-80` (90 / 70) | `border-image` | `backdrop-blur-lg shadow-lg` | `text-secondary` | thêm `focus-ring` |
| overlay | `bg-overlay-control` (`_hover` / `_pressed`) | `--gradient-overlay-border` (paint style `Gradient/overlay-border`) | `backdrop-blur-lg` | `text-white` | `focus-ring-inverse` |
| overlay-light | `bg-overlay-control-light` (`_hover` / `_pressed`) | như overlay | như overlay | `text-black` | `focus-ring-inverse` |
| overlay-ghost | trong suốt (`bg-overlay-control` / `_hover`, hover có blur) | hover như overlay | hover blur | `text-white` | `focus-ring-inverse` |

- Viền gradient (nền đậm): CSS không có `border` gradient bo góc, nên dùng lớp giả `::before` có `background: var(--gradient-skeuomorphic-border)` và `mask` để chỉ chừa viền 2 px (control dưới 24 px: 1 px). Chiều cao không đổi vì viền nằm trong (INSIDE).
- Icon trên nền đậm (primary, primary-neutral, primary + danger) mờ 0,6, hover và active 0,7, ở mọi state (đọc lại 11/12/2026; FB-22 hiểu nhầm là riêng disabled). disabled: cả nút `opacity: 0.5`. Hai ngoại lệ B2 đã ghi vào `ui-rules.md`.
- Thẻ có `data-hierarchy`, `data-size` (30/12/2026), như `data-variant`, `data-size` của shadcn: để component khác, CSS của dự án và bài thử nhận ra kiểu nút.
- Icon trên nền nhạt có màu riêng (30/12/2026), nhạt hơn chữ một bậc, hover và active đậm lên: secondary, secondary-subtle, tertiary, elevated, glass `fg-quaternary` → `fg-quaternary_hover`; secondary-brand, tertiary-brand `fg-brand-secondary` → `_hover`; danger trên nền nhạt `fg-error-secondary` → `fg-error-primary`. overlay theo màu chữ. Icon tự mang class màu thì giữ màu của nó. Bảng này nằm ở `button-variants.tsx`, Icon button dùng chung (chỉ khác glass).
- `buttonVariants(…)` trả về class đã gộp bằng `cn`: gắn thẳng lên thẻ `a` thì `tone="danger"` vẫn đè đúng màu của hierarchy. Trước đó phải tự gọi `cn`, không thì nút đỏ ra màu xám.
- Viền: mọi viền vẽ bằng `::before` nằm trong nút (như stroke INSIDE), nên viền 1 px không làm nút rộng thêm 2 px.
- loading: spinner thay cả hai icon, theo màu chữ chứ không theo màu icon, chữ là `loadingLabel`, nút rõ 100% (không mờ như disabled). Spinner dùng `Loader6Icon` (cung 1/4) của [HL] Icons xoay bằng `motion-safe:animate-spin`; Figma Button loading icon (8993:429278) có thêm vòng nền mờ mà bộ icon chưa có.

## Bàn phím, a11y (APG Button)

- `Enter`, `Space` kích hoạt (thẻ `<button>` có sẵn). `type="button"` mặc định để không tự gửi form; muốn gửi thì `type="submit"`.
- Tên truy cập là chữ hiển thị; nút chỉ có icon dùng Icon button (không phải Button).
- loading: `aria-busy="true"`; `showLoadingText=false` thì tên đọc là `loadingLabel`.
- active chỉ là phản hồi khi nhấn; nút bật tắt dùng Toggle hoặc `aria-pressed`.
- Vùng bấm dưới 24 px (2xs là 28 nên đạt).

## Quyết định (Linh duyệt 11/12/2026)

1. Mặc định `size` trong code là `md` (Figma 2xs).
2. Bỏ `showIconLeading`/`showIconTrailing` trong code: truyền icon là hiện.
3. FB-18 đến FB-21 đã sửa trong Figma (CS-017); FB-20 theo hướng (a), blur 24.
4. FB-22 đóng: icon mờ 0,6 trên nền đậm ở mọi state, không riêng disabled.
5. So sánh shadcn bản Base UI (13/12/2026, trang so sánh, Linh duyệt hết 14 mục): giữ hierarchy + tone, 6 size, iconLeading/iconTrailing, loading có sẵn, cursor-pointer, bo tròn theo mode; bảng đổi ở `src/lib/shadcn-map.ts` (`BUTTON_SHADCN_MAP`), hiện ở mục Khác shadcn của trang. RTL để giai đoạn 5.

## Lên Stable (17/12/2026)

Tactile button (Button hierarchy tactile) Stable, Claude tự duyệt theo A13. Trang so 6 hàng: https://claude.ai/artifact/4JqgciMt7wwGyfvVXo81Nh
- Sửa: icon mờ 60% như Figma.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Trước đó code để icon theo màu chữ, và ghi chú của Icon button nói Figma cũng vậy. Sai: trong Figma hai ô icon gắn biến màu riêng theo hierarchy, nhưng mặc định ẩn nên lần đọc cũ không thấy (công cụ bỏ qua phần bên trong instance đang ẩn). Đọc lại với `figma.skipInvisibleInstanceChildren = false`. Trang so sánh: `/review/button`, 9 hàng.

- Figma còn sót `fg-quaternary` ở tertiary-brand và ở secondary-subtle danger, trong khi Icon button của chính Figma là `fg-brand-secondary` và `fg-error-secondary`. Code theo Icon button; Figma sửa ở CS-355 (FB-217).
- Giữ: quầng sáng hover mép sáng hơn Figma vì Figma pha gradient tới màu tối trong suốt không nhân alpha; hình và cỡ quầng khớp.
