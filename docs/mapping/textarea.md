# Textarea: bảng ánh xạ (A11 bước 1 đến 3)

Đọc [Textarea 1238:278](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1238-278) ngày 14/12/2026. Thuộc tính Figma: `size` sm · md · lg, `invalid`, `state` (default, hover, focused, filled, disabled, read-only), `showLabel`, `showHint`, `showCharacterCounter`, `showResizeHandle`.

**Trạng thái: Stable (16/12/2026, Claude tự duyệt theo A13 trang so Figma và code https://claude.ai/artifact/Nndrp2CYZdyNjtSokV8TGj; lệch còn lại: tay kéo là của trình duyệt, nhãn 14 px ở cả 3 size như Figma); code từ 16/12/2026, `registry/healing/ui/textarea.tsx`, trang `/docs/components/textarea`.** Linh duyệt trang so sánh 13 mục ngày 16/12/2026 ("Duyệt tất cả theo đề xuất"): https://claude.ai/artifact/1qXCvvmVg3ZqiHnKp3GkmH.

## Quyết định đã duyệt

| # | Mục | Quyết định |
|---|---|---|
| 1 | Cấu trúc | `Textarea` chỉ là ô; nhãn, gợi ý, lỗi, bộ đếm đặt bằng Field (như shadcn, như Input). |
| 2 | Nối với Field | Dựng trên Base UI Input (Field.Control) với thẻ textarea: trong Field tự nối nhãn, mô tả, lỗi. |
| 3 | Size | `size` sm (mặc định) · md · lg; padding 12 px; chữ Text sm, md, md. Docs: mobile dùng md (chữ 16 px). |
| 4 | Chiều cao | Chiều cao Figma (112, 128, 144) là min-height; cao dần theo chữ (`field-sizing-content`; Safari trước 26.2, Firefox trước 152 thì `lib/field-sizing` đo bằng JavaScript; Safari mới thì hàm đó chỉ lo chữ gợi ý dài, vì bộ máy của Safari tính chiều cao chữ gợi ý mà quên lề của ô nên cắt mất dòng cuối). Font tải xong muộn, form bấm Reset, class đặt sẵn chiều cao đều được tính lại đúng. `rows` là số dòng tối thiểu: trình duyệt bỏ qua `rows` của ô cao theo chữ, nên `rowsStyle` đưa nó vào min-height. |
| 5 | Tay kéo | Tay kéo của trình duyệt, chỉ kéo dọc (`resize-y`); ẩn khi disabled, read-only. Không vẽ icon riêng. Tắt bằng `className="resize-none"`. |
| 6 | Nền, viền, bóng, bo góc | Như Input: bg-primary, inset-ring border-control, shadow-xs, radius-md; text-primary, placeholder text-placeholder. |
| 7 | Hover, focus | Như Input: hover border-control-hover; focus 2 px border-brand + focus-ring-shadow-xs, hiện cả khi bấm chuột. |
| 8 | Lỗi | aria-invalid hoặc Field lỗi: border-error, hover border-error-hover, focus 2 px border-error + focus-ring-error-shadow-xs. Sửa luôn Input, Input group: hover lỗi dùng border-error-hover. |
| 9 | Khoá | Mờ 50%, con trỏ cấm, không kéo đổi cỡ. |
| 10 | Chỉ đọc | Nền bg-secondary, bỏ bóng, vẫn focus, không kéo đổi cỡ. |
| 11 | Bộ đếm ký tự | `FieldDescription aside` (không thêm prop); đọc to khi gần chạm giới hạn. |
| 12 | InputGroupTextarea | Dùng chung `textareaVariants` (chữ, padding, chiều cao tối thiểu, field-sizing) với `bare` (bỏ viền, nền, bóng, focus); cỡ theo nhóm (xs, sm → sm; md, lg → md); không kéo đổi cỡ. Bỏ `rows=4` mặc định. |
| 13 | Trang docs | Size, Trong Field, Trạng thái, Bộ đếm, Không kéo đổi cỡ, Có nút gửi; So sánh: Input, Input group, Rich text editor, Tag input. |

## Bảng prop

| Figma | Code |
|---|---|
| size sm · md · lg | `size` sm · md · lg |
| invalid | `aria-invalid` hoặc `Field invalid` |
| state hover, focused | trạng thái thật (`:hover`, `:focus`) |
| state disabled | `disabled` |
| state read-only | `readOnly` |
| state filled | có chữ (`value`, `defaultValue`) |
| showLabel, showHint | `FieldLabel`, `FieldDescription`, `FieldError` |
| showCharacterCounter | `FieldDescription aside` |
| showResizeHandle | tay kéo trình duyệt; tắt: `className="resize-none"` |

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Trên giấy ô cao bằng chữ, kể cả ô người dùng đã kéo thấp lại. Trình duyệt chưa có `field-sizing` thì giữ chiều cao đo được trên màn hình.
