# Table cell editor: ánh xạ Figma và code

Đọc [Table cell editor 13806:22078](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=13806-22078) (75 biến thể: `type` 5, `size` xs · sm · md, `state` default · hover · focused · typing, `selected`), [mẫu Grid của APG](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) và hướng dẫn Data Table của shadcn ngày 24/12/2026. shadcn và Base UI không có component này.

**Trạng thái: Stable** (Claude tự duyệt theo A13, 24/12/2026). Tách khỏi Table (A1b): bảng chỉ xem không phải tải phần sửa; đổi `Table` thành `TableGrid` là đủ khi cần.

## Đo từ Figma

- Cao 48, 64, 72 như Table cell cùng cỡ, lề ngang 16. Hai dòng chữ Text sm: giá trị Medium text-primary, dòng phụ text-tertiary; cỡ sm vẫn đúng 64 (đệm dọc 12).
- edit-text-ring: focused nền bg-brand-primary_alt, viền border-brand 2 phía trong, bo 4; typing nền bg-primary.
- edit-text-shadow: focused nền bg-primary, viền border-brand 2, bo 6; typing viền border-primary 2, shadow-lg.
- select-dropdown: chỉ viền focus của Select; typing ô nền bg-primary, shadow-lg.
- badges-multiple, badge-duo: focused viền border-brand 2 vuông góc; typing thêm shadow-lg.
- hover bg-secondary, selected bg-selected: như Table (tô cả hàng).

## Ánh xạ

| Figma | Code | Ghi chú |
|---|---|---|
| bảng chứa ô sửa (role=grid) | `TableGrid` | Table với một điểm dừng Tab và phím mũi tên |
| `type` edit-text-ring · edit-text-shadow | `TableCellInput variant` ring · shadow | |
| `type` select-dropdown | `TableCellEditor` bọc `Select` | |
| `type` badges-multiple | `TableCellEditor` bọc `Combobox multiple` + `TableCellTrigger` | |
| `type` badge-duo | `TableCellEditor` bọc `Popover` + `TableCellTrigger` | |
| `size` | `size` của bảng | |
| `state` focused · typing | trạng thái trình duyệt | |
| `selected` | `TableRow selected` | |
| `showDescription`, `description` | `description` | |
| `showLeadAction` | Checkbox ở cột riêng | tiêu đề cột có "Chọn tất cả" |
| `text` | `value`, `format` | |
| (không) | `validate`, `placeholder`, `readOnly`, `leading`, `label` | thêm so với Figma |

## Quyết định

- **Đi bằng phím theo APG, không tự nghĩ ra.** Mũi tên, Home, End, Page Up, Page Down, Ctrl + Home, End. Ô chỉ có chữ vẫn đứng được để đọc; ô có nút thì focus vào nút, nhiều nút thì ← → đi qua từng nút. Tiêu đề chỉ có chữ thì bỏ qua.
- **Tab khi đang sửa thì lưu rồi mở ô chữ kế** (như bảng tính); gặp Select, Badge thì đứng lại ở đó, Tab tiếp để đi tiếp; dùng mũi tên thì thôi. Trong Table thường, Tab chỉ sang nút kế tiếp như mọi trang.
- **Select, Combobox trong lưới:** mũi tên là đi, mở bằng Enter, Space, Alt + mũi tên. Component gốc mở ngay khi bấm ↓ nên TableGrid nhận phím trước.
- **Gõ thẳng vào ô thì thay giá trị cũ;** phím đầu của bộ gõ (Process, Dead) mở ô và chọn hết chữ cũ để bộ gõ thay. Enter lúc bộ gõ đang chốt chữ chưa phải lệnh lưu.
- **Chưa hợp lệ thì không lưu, không mất chữ:** ô ở lại chế độ sửa, viền đỏ, câu lỗi trong bong bóng (role alert, nối bằng aria-describedby). Rời ô bằng chuột cũng vậy.
- **Chép, dán khi chưa mở ô sửa** (27/12/2026): Ctrl (⌘) + C chép giá trị, Ctrl (⌘) + V dán vào ô đang đứng. Ô nghe trên cả trang trong lúc đang giữ focus, vì ô là một nút chứ không phải ô gõ: Firefox gửi hai lệnh đó cho `body`, nên gắn vào nút thì không bao giờ chạy; Chrome gửi cho phần chữ đang bôi đen nếu trang có chữ bôi đen. `beforecopy`, `beforepaste` cũng được chặn để Safari không làm mờ lệnh Copy, Paste (React Aria làm cùng cách; phần này chưa thử trên Safari thật). Đang bôi đen chữ ở chỗ khác thì chép là chép chữ đó, dán vẫn vào ô.
- **Esc chỉ huỷ sửa.** Hộp thoại của Base UI nghe Esc ở cả React lẫn document nên phải chặn cả hai.
- **Xoá hàng đang đứng:** focus sang hàng thế chỗ, không rơi về đầu trang. Menu mở từ ô (portal) vẫn tính là ở trong ô: xoá hàng bằng menu của chính nó, hay chọn xong trong danh sách rồi Tab tiếp, đều đi từ ô đó.
- **Ô có nhiều nút** (28/12/2026): lúc menu, popover của ô đang mở, Base UI đặt thêm phần tử canh focus (`data-base-ui-focus-guard`) cạnh nút mở. Bảng không tính chúng là nút của ô: tính vào thì rời menu bằng Shift + Tab xong, mũi tên và Tab đi nhầm sang nút khác.
- **Checkbox chọn hàng ở cột riêng:** Figma đặt trong ô sửa; tách ra thì tiêu đề có "Chọn tất cả" và trình đọc nghe đúng tên cột. Tổng rộng như nhau.
- Không thêm TanStack Table: TableGrid chỉ là thẻ table nên ghép được với thư viện đó khi cần.
- Ví dụ đủ thao tác (thêm, nhân bản, xoá, hoàn tác, xuất tệp) là block `data-table-05`.

## So ảnh

14 trạng thái ở 1280, 768, 375, 320, sáng, tối và tương phản cao: khớp Figma (nền, viền, bo, bóng, chiều cao). Khi so thấy 91 đường kẻ, nền của set Figma vẽ ra trắng dù có gắn biến: đã gắn lại (CS-340).

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `TableCellTrigger` khoá: mờ 50%. Figma không vẽ trạng thái này: theo luật "disabled mờ 50% cả component" của Readme.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `TableCellInput`: ghi chữ vào ô trước rồi mới gọi `onBlur` của nơi dùng, như Tag input.
