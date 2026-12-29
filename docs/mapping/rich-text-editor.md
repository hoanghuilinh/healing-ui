# Rich text editor: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026); Linh duyệt thêm thư viện Tiptap cùng ngày. Nguồn: Figma 9292:559325, 9291:557668, 9291:557669, 9291:551743; Tiptap 3; APG Toolbar.

| Figma | Code | Ghi chú |
|---|---|---|
| Rich text editor | `RichTextEditor` | Tiptap StarterKit, TextAlign, Color, Image, Placeholder; giá trị HTML |
| type=default, floating-toolbar | `toolbar` fixed, floating | floating dùng BubbleMenu, chỉ hiện khi bôi chọn |
| size sm | `size="sm"` | Text sm, đệm 16, bo 8, khung 352, cách thanh 8 |
| size md | `size="md"` | Text md, đệm 20, bo 12, khung 424, cách thanh 12 |
| toolbar simple, advanced | `tools` | Mặc định sm là simple, md là advanced (thanh nổi cũng vậy); bộ nút ở `RICH_TEXT_TOOLS` |
| Rich text editor icon | `ToolbarButton` | 32, icon 20 |
| ô chọn phông, cỡ chữ | tool `text-style` | Đổi thành Paragraph, Heading 1 đến 3 |
| color-picker | tool `color` | Menu 6 màu là biến của hệ thống, đổi theo sáng tối |
| link | tool `link` | Popover nhập URL; chỉ nhận http, https, mailto, tel |
| insert-image | tool `image` + `onImageUpload` | Không có hàm tải lên thì ẩn |
| generate | `toolbarEnd` + `useRichTextEditor` | Tuỳ dịch vụ của dự án |
| add, more-options, insert-video, attach-file, insert-code, dismiss-keyboard, justify | không dựng sẵn | Thêm bằng `extensions` và `toolbarEnd` |
| showLabel, showHint | `FieldLabel`, `FieldDescription` | |
| showScrollBar, showResizeHandle | thanh cuộn trình duyệt, `resizable` | |

Bàn phím: Alt F10 vào thanh, Esc về ô soạn, mũi tên giữa các nút. Esc gọi thẳng `view.focus()`, không qua lệnh `focus()` của Tiptap: lệnh đó đợi sang khung hình sau mới đặt lại vùng chọn, trên Safari phím mũi tên bấm liền sau Esc bị mất (dựng lại được 30 trên 30 lần ở WebKitGTK 2.52 và 2.54).

Focus sau khi đóng popup (Text style, Text color, Link): về ô soạn, trừ khi người dùng đã sang nút khác trong editor (Base UI trả focus sau animation khoảng 120 ms, nếu luôn trả về thì menu vừa mở bị đóng).

## Lên Stable (22/12/2026)

So ảnh 4 biến thể: khớp. Ô chọn cỡ chữ của Figma gộp vào ô kiểu chữ.

## Trong Field, khi khoá (25/12/2026, Claude tự duyệt theo A13)

- Nhãn, gợi ý, lỗi của Field thuộc về ô soạn; nút trên thanh công cụ giữ tên riêng. Bấm nhãn đưa con trỏ vào ô soạn. `required` coi ô chỉ có dòng trống là chưa điền.
- Khoá: khung mờ một lần, thanh công cụ rời khỏi thứ tự Tab, nội dung vẫn đọc được.

## Chính sách bảo mật, con trỏ trước ảnh (29/12/2026, Claude tự duyệt theo A13)

- Tiptap chèn một thẻ `style` lúc chạy, CSP chặt sẽ chặn: dấu cách gõ liền nhau bị gộp, con trỏ đứng giữa hai khối không hiện. Nay `injectCSS: false`, CSS đó nằm trong class của ô soạn (hằng `EDITOR_BASE`). So 81 phần tử của trang docs với bản cũ: kiểu tính ra giống hệt.
- Con trỏ đứng trước ảnh, đường kẻ (gap cursor) lấy màu chữ. Bản gốc của Tiptap luôn đen, không thấy ở giao diện tối. Chỉ nhấp nháy khi người dùng không tắt chuyển động.
- Con trỏ đó không còn đẩy khối đầu bài xuống: bản gốc làm mất quy tắc bỏ lề trên của khối đầu (ảnh nhích 8 px).

## Khoảng cách giữa các khối (29/12/2026, Claude tự duyệt theo A13)

- Đoạn văn, danh sách, trích dẫn, khối mã, ảnh cách nhau một cỡ chữ: 14 px ở sm, 16 px ở md (trước là 8 px ở cả hai). Mỗi biến thể trong Figma chỉ có một đoạn văn nên không nói gì về khoảng cách này; theo quy tắc chung của bài viết (`docs/ui-rules.md` B29) để chữ đang soạn trông như lúc đã đăng.
- Tiêu đề cách phần trước nó 20 px, phần sau nó 8 px: mắt thấy ngay tiêu đề thuộc về đoạn nào.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- `onBlur` chạy khi rời cả khung, gồm thanh công cụ và bảng màu. Nhập lại thì bài về nội dung đầu; Ctrl+Z ngay sau đó còn lấy lại được chữ vừa mất.
- Thanh công cụ đúng ngay từ đầu (nút canh trái sáng khi mở trang): trước lần bấm đầu tiên Tiptap chưa báo trạng thái, nên component đọc thẳng từ editor.
- Quy tắc chung cho mọi ô nhập: `docs/ui-rules.md` mục B30.
