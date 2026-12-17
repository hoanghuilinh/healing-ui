# Toast: ánh xạ Figma, shadcn và code

Đọc [Toast 13766:2045](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13766-2045) (`intent` neutral · information · error · warning · success, `style` filled · dark · light · stroke, `size` sm · md · lg; `showIcon`, `showDescription`, `showActions`, `showSecondaryAction`, `showClose`) và shadcn Sonner bản Base UI ngày 17/12/2026. Claude tự duyệt theo A13.

## Đo từ Figma

- Rộng 390. sm: cao 32, padding 4 8, khoảng cách 8, bo 8, Text xs Regular, icon 16, Link xs. md: cao 36, padding 6 8, Text sm Regular, icon 20, Link sm. lg: padding 12 12 16 12, khoảng cách 12, bo 12; tiêu đề Text sm Medium, mô tả Text sm Regular cách 4; hàng hành động cách 10, Link sm, dấu ∙ giữa hai hành động. shadow-xl.
- filled: nền *-solid (neutral bg-secondary-solid), chữ và icon trắng, Link white, nút X dark-background.
- dark: nền bg-primary-solid, chữ trắng, icon fg-*-secondary (neutral fg-quaternary).
- light: nền bg-*-secondary (neutral bg-quaternary), chữ text-primary, icon fg-*-secondary (neutral fg-secondary), Link gray, nút X base.
- stroke: nền bg-primary viền border-secondary, mô tả text-tertiary, icon fg-*-primary.
- Icon: neutral sparkle-2-fill (đổi được), information circle-info-fill, error circle-warning-fill, warning triangle-warning-fill, success circle-check-fill.

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| Toast (set) | `Toaster` từ ui/sonner | `Toaster`, `toast()`, `ToastView` từ ui/toast | Tên chức năng, không theo tên thư viện. |
| intent | `toast.success` … | `intent` hoặc `toast.info`, `toast.success`, `toast.warning`, `toast.error` | |
| style | (không) | `variant` | style là prop của React. |
| size | (không) | `size` sm · md · lg | Code mặc định md (Figma ghi "thường dùng md"). |
| showDescription + description | `description` | `description` (chỉ lg) | |
| showActions + Primary action | `action` | `action` { label, onClick, href } | Bấm xong tự đóng. |
| showSecondaryAction | `cancel` | `secondaryAction` (chỉ lg) | |
| showClose | `closeButton` | `closable` | |
| icon | `icon` | `icon` | |

## Khác (có lý do)

- Có hành động thì mặc định không tự ẩn (WCAG 2.2.1, theo ghi chú A11y của Figma); sonner mặc định 4 giây, Healing 5 giây.
- Vùng Toaster là aria-live polite; chỉ error thêm role alert (tránh đọc hai lần với status).
- light: Link gray đổi sang text-secondary vì text-tertiary trên nền success-secondary ở chế độ tối chỉ đạt 3,5:1 (axe). Đề xuất Figma: FB ghi ở FIGMA_FEEDBACK.
- Chưa làm: Notification (1135:618), Snackbar (mobile).

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code 12 hàng (4 style × 3 size, mỗi hàng 5 intent): https://claude.ai/artifact/JdP8YQNJ3swqWjREFCxj32

- Sửa: stroke viền vẽ phía trong (inset-ring), cao 32, 36 như Figma (trước 34, 38); dark mô tả text-white độ mờ 72%; light nút X icon fg-primary.
- Giữ khác có lý do: light Link text-secondary để đạt 4,5:1 ở chế độ tối (FB-73).
