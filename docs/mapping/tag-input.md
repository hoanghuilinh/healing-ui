# Tag input: bảng ánh xạ

Claude tự duyệt theo A13 (17/12/2026). Nguồn: Figma Tag input 16820:2661; Mantine TagsInput. shadcn không có.

| Figma | Code | Ghi chú |
|---|---|---|
| layout single-line | `TagInput` | Giống |
| layout multi-line (resize, mô tả, đếm ký tự) | `layout="multi-line"`; bộ đếm qua FieldDescription aside | Thêm 17/12/2026 (A13): đếm số thẻ so với max; góc kéo là resize của trình duyệt |
| style inner · outer | `variant` | Giống |
| size xs · sm · md · lg (32, 36, 40, 44) | `size` (mặc định md) | Như Input mặc định md |
| invalid + thẻ lỗi mẫu | `invalid` (cả ô) + `validate` (từng thẻ) | Thêm: thẻ sai tự lỗi |
| state disabled | `disabled` | Giống |
| slot tags | `value`, `defaultValue`, `onValueChange` | Dữ liệu thay slot |
| slot trailing + showTrailing | `trailing` | Có thì hiện |
| showLabel, showHint, Label, Hint | Field, FieldLabel, FieldDescription, FieldError bên ngoài | Như Input |
| showInputHelpIcon | chưa có prop riêng | Đặt Help icon ở trailing |
| [A11y] combobox | textbox | Khác có lý do: chưa có danh sách gợi ý; cần gợi ý dùng Combobox multiple |
| Enter, dấu phẩy; Backspace; mũi tên; aria-live | Giống | |

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: https://claude.ai/artifact/WecMwkrzX8cCsCmJ1cuq42
- Sửa: thẻ 20 ở xs, sm và 24 ở md, lg (trước 20, 24, 28, 28), cả kiểu outer; chữ gõ cao như thẻ; thẻ và chữ cách 6; đệm ngang 8 (xs), 12 (sm, md, lg), có thẻ thì đệm trái 6, 8, 8, 10; outer thẻ cách 6 (md, lg trước đó cách 8, sửa 30/12/2026); icon cảnh báo cuối ô khi lỗi.
- Giữ có chủ đích: đã có thẻ thì ẩn chữ gợi ý (Figma vẫn hiện).

## Sửa 23/12/2026

Đệm khi đã có thẻ (xs 4/6, sm và md trái 8, lg trái 10) nay mới có tác dụng: tên class trước đây ghép bằng `${…}` nên Tailwind không sinh CSS.

## Trong form (25/12/2026, Claude tự duyệt theo A13)

- `name` gửi danh sách thẻ, cách nhau dấu phẩy (trước đó gửi chữ đang gõ dở). `required` là cần ít nhất một thẻ.
- Select đứng trong ô (đơn vị tiền) giữ tên và giá trị riêng.

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Khung khoá mờ 50% một lần: các thẻ bên trong giữ màu thường. Trước đó thẻ vừa mờ vừa đổi sang màu khoá nên chữ chỉ còn khoảng một phần tư độ đậm.

## Khung nổi đóng lúc đang gõ dở (27/12/2026, Claude tự duyệt theo A13)

- Đang gõ dở trong ô nằm ở Popover, Dialog, Drawer mà bấm Esc: chữ gõ dở bỏ đi, giá trị giữ nguyên, ở mọi trình duyệt. Trước đó trên Safari ô tự ghi (`leftByClosing` của `lib/field-scope`, lý do ở `docs/ui-rules.md` mục B23). Rời ô bằng Tab hay bấm chỗ khác thì chữ đang gõ vẫn thành thẻ.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

Kiểu nhiều dòng: trên giấy ô mở hết, hiện đủ thẻ.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Rời ô khi còn chữ gõ dở: thẻ được thêm trước, `onBlur` chạy sau, nên thư viện kiểm đúng danh sách mới. Trước đây thứ tự ngược lại.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
