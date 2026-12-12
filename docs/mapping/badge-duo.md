# Badge duo: bảng ánh xạ prop (F5 bước 1, 2)

Đọc set [Badge duo 13866:11440](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13866-11440) ngày 12/12/2026: 4 biến thể, 81 instance (Table cell editor 80, trang Foundations cũ lưu trữ 1). Mặc định `color=brand`, `label="Label"`, `value="100%"`. Dùng thật: `brand` 80, `gray` 1.

**Trạng thái: Planned** (bảng chờ Linh duyệt). Quét instance lồng: không có instance lồng; 81 instance chỉ ghi đè `width`, `height` (1 instance), không có fill ghi đè.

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

- `Label Container`: padding `spacing-xxs` `spacing-md`, nền `utility-{c}-50`, chữ `utility-{c}-700`, `text-xs` medium.
- `Badge` (phần giá trị): cùng padding, nền `bg-primary`, chữ `utility-neutral-700`, `text-xs` medium.

| color | `{c}` | Nền nhãn | Viền | Chữ nhãn |
|---|---|---|---|---|
| brand | brand | 50 | 200 | 700 |
| error | red | 50 | 200 | 700 |
| success | green | 50 | 200 | 700 |
| gray | neutral | **100** | **300** | 700 |

Code: một `<span>` viền ngoài, hai `<span>` con; `overflow-hidden` để nền con theo bo góc (Figma bo con bằng `radius-none`, khung cha bo).

## Câu hỏi cho Linh

- `gray` dùng nền 100, viền 300, khác ba màu kia (50, 200) và khác Badge outline gray (50, 200). Em đoán có chủ đích: nền neutral-50 gần như trắng, không tách được với phần giá trị nền `bg-primary`. Nếu đúng, code giữ y như Figma; nếu không, sửa về 50, 200 cho đồng bộ.

## A11y

- Chữ hai phần là tên; đọc liền "Coverage 100%". Không có phần trang trí.
- Tương phản: `utility-{c}-700` trên 50 cao hơn trên 100 (T8 đã kiểm 100, đạt); `utility-neutral-700` trên `bg-primary` đạt.

## Figma cần sửa (đề xuất, chờ duyệt)

- **FB-34 (thấp):** description chép từ Badge ("Nhãn trạng thái/phân loại ngắn", nhắc dot, icon only, mà Badge duo không có). Đề xuất: "Badge hai phần: nhãn (có màu) và giá trị. color: brand · error · success · gray (mặc định brand)" và A11y tương ứng.
- **FB-35 (thấp):** chữ phần giá trị không gắn biến `font-family-body` (chữ nhãn có gắn), Dev Mode đọc "Inter" cứng. Khung giá trị tên "Badge" dễ nhầm với component Badge. Đề xuất: gắn biến font, đổi tên khung thành "Value Container" cho cân với "Label Container". Không đổi hình, không có property trỏ vào tên khung.
