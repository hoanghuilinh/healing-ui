# Count badge: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Count badge 18532:4469](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=18532-4469) ngày 12/12/2026: 18 biến thể, 738 instance trong file (Icon button 576, Nav item 56, Metric 40, Tab bar item 24, Conversation item 16, Nav sub item 14, Nav button 7, trên trang 5). Mặc định `size=sm, color=error, type=solid`, `showRing=false`, `count="3"`.

Dùng thật: `sm/error/solid` 624, `md/gray/soft` 72, `sm/gray/soft` 40, còn lại 2. `showRing` bật ở 578 instance (gần hết là chấm đếm trên Icon button).

**Stable 12/12/2026** (Linh duyệt theo đề xuất; trang duyệt Figma và code khớp). Trước đó: Aligned (code `registry/healing/ui/count-badge.tsx`, 12/12/2026; bảng đã duyệt). Quét instance lồng: không có instance lồng, không có fill ghi đè lệch. Bỏ `tabular-nums` cho khớp Figma (Figma dùng số thường); trang duyệt cho thấy code hẹp hơn 0.5 đến 1.5 px ở số nhiều chữ số do đo chữ, chiều cao khớp.

## API đề xuất

```tsx
<CountBadge count={3} />
<CountBadge count={128} />                    // hiện "99+"
<CountBadge count={12} color="gray" type="soft" size="md" />
<CountBadge count={5} ring />                 // đặt chồng lên icon, avatar
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `size` sm · md · lg | VARIANT | `size?: "sm" \| "md" \| "lg"` | Cao 16, 20, 24. Mặc định `sm` như Figma |
| `color` error · brand · gray | VARIANT | `color?: "error" \| "brand" \| "gray"` | Mặc định `error` |
| `type` solid · soft | VARIANT | `type?: "solid" \| "soft"` | Mặc định `solid` |
| `showRing` | BOOLEAN | `ring?: boolean` | Cùng tên với `Dot` (`ring`). Viền tách 2 px `bg-primary`, không đổi kích thước |
| `count` | TEXT | `count: number` | Bắt buộc |
| (description: "số trên 99 ghi 99+") | | `max?: number` (mặc định 99) | Code tự đổi `128` thành `99+`; Figma ghi tay |

## Giải phẫu

Khung auto layout ngang, giữa; rộng tự giãn theo chữ, `minWidth` bằng chiều cao (1 chữ số là hình tròn).

- `Ring` (ẩn, bật bằng `showRing`): khung tuyệt đối, giãn theo khung, lệch ra ngoài 2 px, nền `bg-primary`. Code: `ring-2 ring-(--color-bg-primary)` (box-shadow, không đổi kích thước, như `Dot`).
- `Fill`: khung tuyệt đối giãn theo khung, mang màu nền. Code: nền của chính phần tử.
- `count`: chữ.

Đã thử "99+" trên instance tạm: Fill và Ring giãn đúng (rộng 28), không lỗi.

## Kích thước (biến đã gắn)

| | sm | md | lg |
|---|---|---|---|
| Cao, rộng tối thiểu | `control-height-5xs` (16) | `control-height-4xs` (20) | `control-height-3xs` (24) |
| Padding ngang | `spacing-xs` (4) | `spacing-sm` (6) | `spacing-sm` (6) |
| Chữ | Text xxs/Medium | Text xs/Medium | Text sm/Medium |
| Bo góc | `radius-full` | | |

## Màu

| color | solid: nền | solid: chữ | soft: nền | soft: chữ |
|---|---|---|---|---|
| error | `bg-error-solid` | `text-white` | `utility-red-100` | `utility-red-700` |
| brand | `bg-brand-solid` | `text-on-brand-solid` | `utility-brand-100` | `utility-brand-700` |
| gray | `bg-inverse-solid` | `text-primary_on-inverse` (CSS `--color-text-primary-on-inverse`) | `utility-neutral-100` | `utility-neutral-700` |

Soft giống hệt Badge soft (không viền), dùng lại bảng màu trong `badge-variants.tsx`. Ba cặp solid đã có trong `tokens:contrast`.

## A11y (spec trong description)

- Không đọc số trơn: phần tử chứa có `aria-label` đủ nghĩa ("3 thông báo chưa đọc"), badge `aria-hidden`. Code: `CountBadge` là `<span>` thường; trang docs hướng dẫn hai cách: (a) badge trang trí, đặt `aria-hidden` và `aria-label` ở nút chứa; (b) badge đứng riêng thì thêm chữ ẩn (`sr-only`).
- Số đổi theo thời gian thực: `aria-live="polite"` đặt ở vùng chứa, không đặt trên badge (tránh đọc lặp khi nhiều badge cùng đổi).
- Màu không là cách đọc duy nhất: số luôn hiện.

## Không cần sửa Figma

Không có mục `FIGMA_FEEDBACK` cho Count badge. Bước 4 xong: code, trang docs `/docs/count-badge`, test hành vi (kích thước, 99+, ring, màu), so ảnh.

## Chữ số theo ngôn ngữ (27/12/2026, Claude tự duyệt theo A13)

- Số viết bằng chữ số của `LabelsProvider` (ar-EG: ٥, ٩٩+). "99+" giữ thứ tự như đã viết ở trang rtl; mẫu `atLeast` của CLDR cho tiếng Ba Tư cũng viết như vậy. `CountBadge` vẫn là Server Component: phần đổi chữ số là `LabelDigits`, một component con chạy ở trình duyệt.
