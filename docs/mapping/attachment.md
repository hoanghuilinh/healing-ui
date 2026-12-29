# Attachment: bảng ánh xạ prop

Figma Prompt attachment 18365:906. Code `registry/healing/ui/attachment.tsx` (Attachments, Attachment). Claude tự duyệt theo A13 (18/12/2026).

| Figma | Code | Ghi chú |
|---|---|---|
| type file | `type="file"` (mặc định) | bg-primary, viền border-secondary trong, bo 12, đệm 8, khe 8; tối đa 280 |
| File type icon md 40 | `icon` | Mặc định `FileTypeIcon` theo đuôi trong `name`; tên không có đuôi thì ô xám 40 có icon tệp 20 |
| fileName | `name` | Text sm Medium text-primary, cắt dấu ba chấm |
| fileSize | `size` | Text xs text-tertiary |
| Remove (Button utility tertiary 3xs) | `onRemove`, `removeLabel` | Tên mặc định "Remove " + tên tệp |
| type image | `type="image"`, `src` | 56 × 56, bo 12, viền border-image trong; nút gỡ Button utility elevated 4xs ở (32, 4) |
| showRemove | có hay không `onRemove` | Tệp đã gửi: bỏ onRemove |
| status complete · uploading · processing · error (CS-349) | `status` | processing là `status="uploading"` không kèm `progress`; xem mục dưới |
| percent | `progress` | số 0 đến 100 |
| processingText, errorText | `statusText` | |
| showRetry | có hay không `onRetry`, `retryLabel` | Thử lại cũng không được (tệp quá lớn): bỏ onRetry |
| (không có) | `render`, `onOpen`, `openLabel` | Bấm cả thẻ để mở xem trước: xem mục dưới |
| (không có) | `href`, `target`, `download` | Tệp đã gửi mở được: tên tệp là liên kết phủ cả thẻ, ảnh có liên kết tên là tên tệp (Activity feed yêu cầu "tệp đính kèm là liên kết có tên tệp") |
| (danh sách) | `Attachments` | ul có tên (mặc định Attachments), khe 8, xuống dòng |

File upload item (1175:100366) là việc khác: FileUploadItem là dòng rộng trong khu tải tệp của form (dung lượng đã tải, xoá), Attachment là thẻ nhỏ cạnh nhau trong ô soạn, trong tin nhắn.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). shadcn có Attachment riêng từ tháng 6/2026, bản ghi trước đây nói không có là sai.

- Giữ một component nhận prop (`name`, `size`, `src`): Figma chỉ có hai kiểu thẻ, ghép từ 8 phần con không cho thêm gì.
- Trạng thái đang tải lên, lỗi và nút phủ cả thẻ để mở xem trước: đã thêm cùng ngày, xem mục dưới. Có FileUploadItem rồi vẫn cần: trong ô soạn của chat, dòng rộng của form không vừa.
- Nhiều tệp thì xuống dòng thay vì cuộn ngang: tệp nào cũng thấy ngay.
- Chưa có `size="sm"`, `orientation="vertical"`: Figma vẽ một cỡ, xếp ngang.

## Đang tải lên, tải hỏng, mở xem trước (26/12/2026, Claude tự duyệt theo A13)

| shadcn | Code | Ghi chú |
|---|---|---|
| `state="uploading"` | `status="uploading"`, `progress` | Cùng tên với FileUploadItem. Có `progress`: thanh Progress sm (4) kèm phần trăm ở chỗ của dung lượng. Không có, hoặc không phải số (chia cho tổng bằng 0): vòng quay 12 kèm `statusText` |
| `state="processing"` | `status="uploading"`, `statusText` | Cùng một kiểu: việc đang chạy, chưa biết bao lâu |
| `state="error"` | `status="error"`, `statusText`, `onRetry` | Viền trong 2 border-error như File upload item, chữ lỗi xuống dòng chứ không cắt |
| `state="idle"`, `"done"` | không truyền, `status="complete"` | |
| `AttachmentTrigger` | `render`, `onOpen`, `openLabel` | `render={<DialogTrigger />}` hoặc link của Next; hàm `onOpen` khi nơi dùng tự giữ trạng thái mở |

- Ảnh 56 đang tải: lớp phủ bg-overlay-control (đen 60%), thanh trắng 4 ở đáy cách mép 6; chưa biết tiến độ thì vòng quay 16 ở góc dưới trái, không đụng nút X ở góc trên phải. Đo trên ảnh trắng tinh: phần đã tải so với lớp phủ và so với rãnh đều trên 3:1.
- Ảnh tải hỏng thành thẻ có ảnh thu nhỏ 40: ô 56 không đủ chỗ cho lý do và nút thử lại, mà chữ chỉ hiện khi trỏ chuột thì điện thoại không đọc được (docs/ui-rules.md B10).
- Ảnh chưa có `src`, hoặc trình duyệt không mở được (ảnh HEIC của iPhone trên Chrome, link hỏng): ô bg-tertiary có icon ảnh 20 fg-quaternary, như ô của tệp không rõ loại, vẫn đọc tên tệp. Đang tải trên ô này thì không có lớp phủ, thanh và vòng quay theo màu thường.
- Có `status` thì thẻ rộng ít nhất 200 (khổ mẫu của Figma), để chữ trạng thái dài ngắn không làm thẻ co giãn. Số phần trăm chừa sẵn chỗ cho 100%, thanh không ngắn lại.
- Nút X là cùng một nút lúc tải, hỏng, xong (chỉ đổi tên huỷ, gỡ) và cả khi ảnh đổi thành thẻ, nên đang đứng ở đó thì focus không mất. Bấm thử lại bằng bàn phím: nút biến mất, focus sang nút X.
- Lời báo lỗi (role alert) mở đầu bằng tên tệp, chỉ trình đọc màn hình đọc: nhiều tệp cùng tải thì câu "Upload failed" đứng một mình không nói được tệp nào. FileUploadItem sửa theo.
- Tương phản cao: bỏ lớp phủ trên ảnh (nền hệ thống sẽ che hết ảnh), thanh và vòng quay tự có nền.

## In ra giấy (29/12/2026, Claude tự duyệt theo A13)

- Là một khối, không bị chia đôi giữa hai tờ giấy (`print:break-inside-avoid`). Quy tắc chung: ui-rules B27.
