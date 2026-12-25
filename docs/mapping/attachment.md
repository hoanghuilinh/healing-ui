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
| (không có) | `href`, `target`, `download` | Tệp đã gửi mở được: tên tệp là liên kết phủ cả thẻ, ảnh có liên kết tên là tên tệp (Activity feed yêu cầu "tệp đính kèm là liên kết có tên tệp") |
| (danh sách) | `Attachments` | ul có tên (mặc định Attachments), khe 8, xuống dòng |

Trùng với File upload item (1175:100366): giữ FileUploadItem trong FileUpload (đã Stable, có tiến độ, lỗi, thử lại); Attachment cho tệp đã chọn, không tiến độ.

## So lại với shadcn (26/12/2026, Claude tự duyệt theo A13)

Nguồn: `apps/v4/registry/bases/base/ui` của shadcn (không đổi từ 25/11/2026). shadcn có Attachment riêng từ tháng 6/2026, bản ghi trước đây nói không có là sai.

- Giữ một component nhận prop (`name`, `size`, `src`): Figma chỉ có hai kiểu thẻ, ghép từ 8 phần con không cho thêm gì.
- Trạng thái đang tải lên, lỗi: ở Healing là FileUploadItem (tiến độ, huỷ, thử lại).
- Nhiều tệp thì xuống dòng thay vì cuộn ngang: tệp nào cũng thấy ngay.
- Còn thiếu so với shadcn: nút phủ cả thẻ để mở bản xem trước (`AttachmentTrigger` không phải link); Healing chỉ có `href`.
