# Icon button: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Icon button 16830:14762](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=16830-14762) ngày 12/12/2026: 576 biến thể (cùng trục với Button), 1.145 instance trong file (bỏ node mồ côi). Dùng nhiều nhất: tertiary sm 240, tertiary md 215, tertiary xs 112, secondary sm 98, tertiary lg 80, secondary md 77. Mặc định `size=2xs, hierarchy=primary, state=default, tone=default`.

**Trạng thái: Aligned 12/12/2026** (bảng Linh duyệt; code `registry/healing/ui/icon-button.tsx`, docs `/docs/icon-button`, test `tests/icon-button.spec.ts`). Quét instance lồng: `Dot` (md, error, showRing) và `Count badge` (sm, error, solid, showRing) có ở cả 576 biến thể, cùng variant, không fill ghi đè; 0 lệch.

## API đề xuất

```tsx
<IconButton icon={<TrashIcon />} accessibleLabel="Delete" hierarchy="tertiary" />
<IconButton icon={<BellIcon />} accessibleLabel="Notifications, 3 unread" count={3} />
<IconButton icon={<BellIcon />} accessibleLabel="Notifications, new" dot />
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `size` 2xs · xs · sm · md · lg · xl | VARIANT | `size?:` 6 giá trị | Vuông 28, 32, 36, 40, 44, 48. Mặc định `md` như Button (lệch có chủ đích, đã chốt ở Button) |
| `hierarchy` 12 giá trị | VARIANT | `hierarchy?:` như Button | Dùng chung `buttonVariants` (màu, viền, bóng, focus) |
| Set riêng Tactile icon button (18407:2069): `size`, `color` 4 màu | VARIANT | `hierarchy="tactile"`, `tone` như Button tactile | Gộp theo bảng mapping. Thêm 17/12/2026, Claude tự duyệt theo A13 |
| `tone` default · danger | VARIANT | `tone?:` như Button | danger chỉ ở primary, secondary, secondary-subtle, tertiary (union có điều kiện, như Button) |
| `state` hover · focused · active | VARIANT | CSS | Như Button |
| `state` disabled · loading | VARIANT | `disabled`, `loading` | loading: spinner thay icon, `aria-busy`; tên giữ nguyên (description A11y) |
| `icon` | INSTANCE_SWAP | `icon: ReactNode` (bắt buộc) | Icon từ `@healing-icons/react`; 16 px (2xs, xs), 20 px (sm đến xl) |
| `accessibleLabel` | TEXT | `accessibleLabel: string` (bắt buộc) → `aria-label` | TypeScript bắt buộc; lớp `a11yLabel` trong Figma chỉ để Dev Mode đọc |
| `showDot` | BOOLEAN | `dot?: boolean` | Chấm `Dot` md error `ring`. Bỏ chữ `show` như quy ước Button (B3) |
| `showBadge` (+ số trong Count badge) | BOOLEAN | `count?: number` | Có số là hiện `CountBadge` sm error solid `ring`, `max` 99. Không có prop show riêng |
| (không có) | | `tooltip`? | **Đã chốt** (Linh duyệt 12/12/2026): chưa gắn tooltip; khi có Tooltip (đợt 4) thêm prop `tooltip?: boolean` (mặc định true, dùng `accessibleLabel`). **Đã làm 16/12/2026**: `tooltip?: boolean \| string` |

## Giải phẫu

- Khung: padding đều `button-padding-icon-{size}` (6, 8, 8, 10, 12, 14), radius như Button cùng size (`button-radius-sm`, `md`, `md`, `lg`, `xl`, `xl`). Token đã có trong code (`--button-padding-icon-*`).
- `icon`: 16 hoặc 20 px.
- `Dot`, `Count badge`: định vị tuyệt đối ở lớp gốc, chồng góc phải trên icon. Số từ hai chữ số giãn sang phải, vượt mép nút chứ không bị cắt (26/12/2026).

| size | Nút | Icon | Dot (x, y) | Count badge (x, y) |
|---|---|---|---|---|
| 2xs | 28 | 16 | 16, 4 | 12, 3 (kéo vào trong 2 px để không bị cắt) |
| xs | 32 | 16 | 18, 6 | 16, 5 |
| sm | 36 | 20 | 22, 6 | 20, 5 |
| md | 40 | 20 | 24, 8 | 22, 7 |
| lg | 44 | 20 | 26, 10 | 24, 9 |
| xl | 48 | 20 | 28, 12 | 26, 11 |

Quy luật: Dot lệch phải icon 2 px, lên trên 2 px (`right = pad - 2`, `top = pad - 2`); Count badge `top = pad - 3`, mép phải bằng mép phải icon cộng 8 (từ xs: `right = pad - 8`), riêng 2xs kéo vào 2 px (`right = 0`). Code đặt bằng `absolute` theo token padding, không đặt số cứng.

## Figma đã xem

- **FB-36 (trung bình):** phần `[Code]` cuối description còn tả style kẹo bóng cũ (token `--button-{role}-rim-top`, `gloss`, `lip`, fill bóng kính), mâu thuẫn với đoạn "Style nút (11/12/2026, thay kẹo bóng): … Không còn bóng kính" ngay trên. Dev đọc `[Code]` sẽ dựng sai. **Đã sửa CS-028** (12/12/2026): `[Code]` mới tả IconButton theo code. Chỉ sửa chữ.
- **FB-37 (thấp, hỏi):** Count badge một chữ số vừa khít (2xs, xs, sm chạm mép phải nút; md, lg, xl cách 2, 4, 6 px). Số dài ("99+", rộng 28) giãn sang phải nên vượt mép nút ở mọi size (2xs vượt 12 px, xl 6 px) và bị Clip content cắt. CS-028 từng chấp nhận vì số dài hiếm trên nút. **Mở lại 26/12/2026:** thanh đầu ứng dụng có chuông 10 tin, số bị cắt mất nửa viên tròn. Code bỏ cắt tràn, vẫn neo mép trái. **Figma sửa ở CS-350 (27/12/2026):** kiểu có gờ, bóng, nền kính, mọi biến thể focused và size 2xs cần Clip content để vẽ đúng bóng, nên ở đó số neo mép phải và giãn sang trái, nằm trọn trong nút; kiểu phẳng còn lại tắt Clip content, số giãn sang phải như code.

## A11y

- `<button aria-label={accessibleLabel}>`; icon `aria-hidden`. Dot, Count badge `aria-hidden`: nghĩa phải nằm trong `accessibleLabel` ("Notifications, 3 unread").
- Bật tắt (ghim, tắt tiếng): `aria-pressed`, tên giữ nguyên.
- Vùng bấm 2xs = 28 ≥ 24 (WCAG 2.5.8).

## Màu icon (trang duyệt 12/12/2026)

Figma gắn biến màu riêng cho icon. Button dùng cùng bảng (từ 30/12/2026, `button-variants.tsx`), chỉ khác glass: Button `fg-quaternary`, Icon button `fg-secondary` vì không có chữ đứng cạnh. Hover, active dùng biến `_hover`; focused, disabled như default; loading: vòng quay theo màu icon (Button theo màu chữ). Giống nhau ở mọi size.

| hierarchy | icon | hover, active |
|---|---|---|
| primary, primary-neutral, primary + danger | theo màu chữ, mờ 0,6 (như Button) | mờ 0,7 |
| secondary, secondary-subtle, tertiary, elevated | `fg-quaternary` | `fg-quaternary_hover` |
| secondary-brand, tertiary-brand | `fg-brand-secondary` | `fg-brand-secondary_hover` |
| glass | `fg-secondary` | `fg-secondary_hover` |
| overlay, overlay-ghost, overlay-light | `fg-white`, `fg-black` (theo màu chữ) | như default |
| secondary, secondary-subtle, tertiary + danger | `fg-error-secondary` | `fg-error-primary` |

Tương phản `fg-quaternary` (neutral-500): 4,7:1 trên nền trắng, thấp nhất 3,2:1 trên nền tối neutral-800; đạt 3:1 (WCAG 1.4.11).

## Khác Figma (code)

- FB-38 (đã sửa CS-030): Figma bỏ viền, bóng ở tertiary-brand và tertiary danger khi hover, focused, active; code vốn theo Button nên không đổi.
- Số từ hai chữ số: code giãn sang phải ở mọi kiểu (che icon ít nhất); Figma giãn sang trái ở các kiểu bật Clip content (FB-37, CS-350).
- FB-39 (đã sửa CS-350): Figma không vẽ vòng focus ở secondary-subtle, tertiary, glass vì các biến thể đó tắt Clip content (Figma chỉ tính spread của bóng khi khung có nền và bật Clip content). Trước đây ghi nhầm là lỗi của ảnh chụp. Code vẫn có vòng focus như Button.
- FB-202 (đã sửa CS-350): Figma bỏ viền, gờ sáng thừa ở secondary-subtle danger; code vốn theo Button nên không đổi.
- Bật cả `dot` và `count`: code chỉ hiện số (Figma cho bật cả hai, chồng lên nhau).
- Vị trí Dot, Count badge viết bằng `calc(var(--button-padding-icon-{size}) ± n)`; test `tests/icon-button.spec.ts` kiểm từng size khớp bảng trên.

## Lên Stable (17/12/2026)

Trang so Figma và code 8 hàng và mục blur nền: https://claude.ai/artifact/41E4ZREtJSj1sn4y6BztCL. Khớp; lệch nhỏ: nền secondary-subtle danger bên code nhạt hơn một chút; Figma không vẽ vòng focus ở secondary-subtle, tertiary (FB-39, sửa ở CS-350). Claude tự duyệt theo A13.

## Lên Stable (17/12/2026)

Tactile icon button (IconButton hierarchy tactile) Stable, Claude tự duyệt theo A13. Trang so 6 hàng: https://claude.ai/artifact/8koSVFbBeXqntn6eYa369E
- Sửa: icon mờ 60% như Figma (dùng chung lớp tactile với Button).
