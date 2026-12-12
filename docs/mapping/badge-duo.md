# Badge duo: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Badge duo 13866:11440](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13866-11440) ngày 12/12/2026: 4 biến thể, 81 instance (Table cell editor 80, trang Foundations cũ lưu trữ 1). Mặc định `color=brand`, `label="Label"`, `value="100%"`. Dùng thật: `brand` 80, `gray` 1.

**Stable 12/12/2026** (Linh duyệt theo đề xuất; trang duyệt Figma và code khớp). Trước đó: Aligned (code `registry/healing/ui/badge-duo.tsx`, 12/12/2026; bảng duyệt theo Đề xuất thêm; FB-34, FB-35 đã sửa CS-026). Quét instance lồng: không có instance lồng; 81 instance chỉ ghi đè `width`, `height` (1 instance), không có fill ghi đè.

## API đề xuất

```tsx
<BadgeDuo label="Coverage" value="100%" />
<BadgeDuo label="Lỗi" value="3" color="error" />
```

| Figma | Kiểu | Code | Ghi chú |
|---|---|---|---|
| `color` brand · error · success · gray | VARIANT | `color?: "brand" \| "error" \| "success" \| "gray"` | Mặc định `brand` như Figma |
| `label` | TEXT | `label: ReactNode` | Phần trái, có màu |
| `value` | TEXT | `value: ReactNode` | Phần phải, nền trắng |
| (không có `size`) | | (không có) | Một cỡ, cao 20 |

## Giải phẫu

Khung ngang, gap 0, bo `radius-sm`, viền 1 px `border-width-sm` màu `utility-{c}-200` bọc cả hai phần.

- `Label Container`: padding `spacing-xxs` `spacing-md`, nền `utility-{c}-50`, chữ `utility-{c}-700`, text style `Uppercase/Text xs-Medium` (Inter, viết hoa). Code: `uppercase`.
- `Value Container` (trước CS-026 tên `Badge`): cùng padding, nền `bg-primary`, chữ `utility-neutral-700`, Geist Mono xs Medium (gắn `font-family-mono` từ CS-026). Code: `font-mono`.

| color | `{c}` | Nền nhãn | Viền | Chữ nhãn |
|---|---|---|---|---|
| brand | brand | 50 | 200 | 700 |
| error | red | 50 | 200 | 700 |
| success | green | 50 | 200 | 700 |
| gray | neutral | **100** | **300** | 700 |

Code: một `<span>` ngoài, hai `<span>` con; `overflow-hidden` để nền con theo bo góc (Figma bo con bằng `radius-none`, khung cha bo). Viền Figma là stroke trong nên khung vẫn cao 20: code vẽ bằng `outline -outline-offset-1` (nằm trên nền hai con, không cộng chiều cao; `border` sẽ ra 22, `inset-ring` bị nền con che).

## Màu gray

- `gray` dùng nền 100, viền 300, khác ba màu kia (50, 200) và khác Badge outline gray (50, 200). Em đoán có chủ đích: nền neutral-50 gần như trắng, không tách được với phần giá trị nền `bg-primary`. Code giữ y như Figma (Figma là nguồn của giá trị) và CS-026 ghi lý do vào description. Linh muốn đồng bộ về 50, 200 thì báo lại.

## A11y

- Chữ hai phần là tên; đọc liền "Coverage 100%". Không có phần trang trí.
- Tương phản: `utility-{c}-700` trên 50 cao hơn trên 100 (T8 đã kiểm 100, đạt); `utility-neutral-700` trên `bg-primary` đạt.

## Figma đã sửa (CS-026)

- **FB-34 (thấp, đã sửa CS-026):** description chép từ Badge ("Nhãn trạng thái/phân loại ngắn", nhắc dot, icon only, mà Badge duo không có). Đề xuất: "Badge hai phần: nhãn (có màu) và giá trị. color: brand · error · success · gray (mặc định brand)" và A11y tương ứng.
- **FB-35 (thấp, đã sửa CS-026):** chữ phần giá trị không gắn biến font (chữ nhãn có gắn `font-family-body`), Dev Mode đọc "Geist Mono" cứng. Đã gắn `font-family-mono` (không phải body: chữ giá trị cố ý dùng Geist Mono; lần thử đầu gắn body đổi chữ thành Inter, hoàn tác ngay). Khung giá trị tên "Badge" dễ nhầm với component Badge. Đề xuất: gắn biến font, đổi tên khung thành "Value Container" cho cân với "Label Container". Không đổi hình, không có property trỏ vào tên khung.
