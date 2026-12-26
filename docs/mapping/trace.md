# Trace: bảng ánh xạ

Claude tự duyệt theo A13 (22/12/2026). Không có hình Figma. Nguồn: shadcn Trace (bản Base UI).

| shadcn | Figma | Code | Ghi chú |
|---|---|---|---|
| `Trace` | (không có) | Giống | Xếp dọc, khe 10, chữ sm |
| `TraceLine` `status` | | Giống | xong text-tertiary, running text-secondary, error text-error-primary, pending mờ icon |
| ánh sáng chạy trên chữ (running) | | Bỏ | Giữ tương phản ổn định, không thêm keyframes; dùng Spinner |
| `TraceIcon`, `TraceTitle`, `TraceDescription` | | Giống | Title một dòng, hết chỗ mới có dấu ba chấm. Description vẫn đủ chữ khi title dài; cả hai cùng dài thì mỗi bên một nửa |
| `TraceCollapsible`, `Trigger`, `Content` | | Giống | Dựng trên Collapsible; kẻ trái border-secondary |

## Khi bị khoá (26/12/2026, Claude tự duyệt theo A13)

- `TraceCollapsibleTrigger` khoá: mờ 50%, trỏ vào không đổi màu chữ.
