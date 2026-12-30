# File upload: ánh xạ Figma, shadcn và code

Đọc [File upload 1175:101149](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1175-101149) (`size` sm · md, `type` progress-bar · progress-fill, `breakpoint`, `invalid`; showLabel, showHint, showDropzone, showFileQueue), [.File upload base 1175:100312](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1175-100312) (`state` default · hover · focused · dragover · disabled) và [File upload item 1175:100366](https://www.figma.com/design/RCHSdihNFoRAU45jXRv6Jd/?node-id=1175-100366) (`type`, `iconType`, `status`, showReplace) ngày 17/12/2026. shadcn không có; tham khảo Attachment của shadcn, Ant Upload. Claude tự duyệt theo A13.

## Đo từ Figma

- Vùng thả md: cao 124, đệm 16 24, bo 12, nền bg-primary, viền nét đứt 1 (4, 4) border-secondary; nội dung canh giữa, khe 12; featured icon modern gray md 40 (cloud-upload 20); dòng chữ "Click to upload" (Link sm color) + "or drag and drop" Text sm text-tertiary, khe 4; gợi ý Text xs text-tertiary.
- Vùng thả sm: cao 64, đệm 12 16, một hàng, featured icon sm 32 (icon 16).
- hover: nền bg-primary_hover, viền border-primary. focused: focus-ring. dragover: nền bg-brand-primary, viền 1,5 border-brand. disabled: nền bg-secondary. invalid: viền border-error.
- Dòng tệp: đệm 16, khe 12, bo 12, nền bg-primary, viền 1 border-secondary (lỗi: 2 border-error). Tên Text sm Medium text-secondary; dòng phụ Text sm text-tertiary, vạch ngăn cao 12 border-primary, khe 8; trạng thái icon 16 + chữ Text sm Medium (lỗi text-error-primary).
- progress-bar: Progress md nhãn phải dưới chữ. progress-fill: nền bg-secondary tô theo phần trăm, chữ phần trăm.
- Nút cuối: Button utility 2xs (xmark khi đang tải, trash khi xong, lỗi); lỗi có Button 2xs tertiary danger "Try again".

## Ánh xạ

| Figma | shadcn | Code | Ghi chú |
|---|---|---|---|
| File upload | (không) | `Field` + `FileUploadDropzone` + `FileUploadList` | showLabel, showHint là FieldLabel, FieldDescription. |
| .File upload base | (không) | `FileUploadDropzone` | Button mở input file ẩn. |
| size | (không) | `size` sm · md | |
| state | (không) | trạng thái trình duyệt, `data-dragover` | |
| invalid | (không) | `invalid` | Viền đỏ; chữ lỗi nối bằng aria-describedby. |
| File upload item | Attachment | `FileUploadItem` | |
| status in-progress · complete · error | (không) | `status` uploading · complete · error | |
| type progress-bar · progress-fill | (không) | `type` bar · fill | |
| iconType | (không) | `icon` | file-type là `FileTypeIcon`, thumbnail là ảnh 40 (alt rỗng); mặc định icon file 20. |
| showReplace | (không) | `onReplace` | Có hàm thì có nút thay tệp trước nút xoá, cách 4. Bấm mở hộp chọn tệp (`accept`), chọn xong hàm nhận tệp mới. |

## Khác (có lý do)

- Viền nét đứt vẽ bằng outline lệch vào 1 px: không đổi kích thước khi viền dày 1,5 lúc kéo vào (Figma stroke INSIDE).
- Viền dòng tệp ở lớp ::after: nền tô tiến độ không che viền.
- Không dùng aria-invalid trên vùng thả (button không nhận); lỗi đọc qua chữ lỗi nối aria-describedby.
- Lời báo lỗi của dòng tệp (role alert) có tên tệp đứng trước, chỉ trình đọc màn hình đọc (26/12/2026): nhiều tệp cùng tải thì phải nghe được tệp nào hỏng.
- Image upload (ảnh đại diện, logo) là component riêng ([bảng](image-upload.md)); icon loại tệp là `FileTypeIcon` trong prop `icon`.

## Lên Stable (17/12/2026)

Claude tự duyệt theo A13. Trang so Figma và code: vùng thả https://claude.ai/artifact/HkcvS9ZAPgkP1RFznmnTgP; dòng tệp https://claude.ai/artifact/22SzrmGSRptXLp5nWkpCNC
- Sửa: icon cách chữ 8px (Figma Content gap 8), nút xoá cách 12px; thanh tiến độ size md; dòng lỗi icon tệp đỏ fg-error-secondary, khe 6px, nút thử lại icon Refresh; thêm prop retryLabel.
- Sửa ở Progress: ô nhãn % bên phải cao đúng 20 (trước đó cao 24 theo line-height của cha).
- Khớp: vùng thả sm, md, lỗi; dòng complete, fill.

## Trong Field (25/12/2026, Claude tự duyệt theo A13)

- Vùng thả nhận nhãn, gợi ý, câu lỗi và viền lỗi của Field, không phải tự nối id. Tên đọc là nhãn rồi tới dòng chữ trong vùng thả. Bấm nhãn mở hộp chọn tệp như ô `file` của trình duyệt.
- Không gửi giá trị theo Form: tệp do nơi dùng giữ (tải lên, xếp hàng, thử lại).

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- Vùng thả khoá: nền, viền và dòng chữ bấm được không đổi khi trỏ vào. Vùng thả vừa khoá vừa lỗi thì giữ viền đỏ như Figma.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.

## Trong form (29/12/2026, Claude tự duyệt theo A13)

- Rời vùng thả trong Field không còn gây lỗi JavaScript, như Wheel picker. Form không giữ tệp: nhập lại thì nơi dùng tự bỏ tệp trong `onReset`.

## Màu icon (30/12/2026, Claude tự duyệt theo A13)

Đọc lại Figma kèm các ô icon đang ẩn, sửa code cho khớp. Bảng chung: ui-rules B31.

- Icon trạng thái cạnh dung lượng: đang tải `fg-quaternary`, xong `fg-success-primary`, lỗi `fg-error-primary`. Icon của nút Thử lại theo Button.

## Vạch ngăn trong dòng tệp (30/12/2026, Claude tự duyệt theo A13)

- Dòng phụ: cỡ tệp và trạng thái cách nhau 16, vạch 1 px đứng giữa và không chiếm chỗ (Figma vẽ vạch rộng 0). Trước là 17.
