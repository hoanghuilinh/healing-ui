# Họ Badge: Stable

**Stable 12/12/2026:** cả 6 component (Linh duyệt theo đề xuất). Dòng Code đã thêm vào description Figma ở CS-027. Chuẩn bị 12/12/2026. Stable theo `docs/components-plan.md` F5 bước 6: Linh duyệt bằng mắt (trang duyệt), cập nhật `figma-map.md`, `CHANGELOG.md`, registry, rồi trình dòng "Code: …" thêm vào cuối description của set trong Figma.

## Trạng thái từng component

| Component | Code | Trang duyệt | Việc còn chặn Stable |
|---|---|---|---|
| Badge | Stable | https://claude.ai/artifact/4Mw6V6WqYVDt2VAyfjUt4p | Xong; FB-25 (padding vài ô) còn mở, sửa thì ghi CHANGELOG |
| Badge group | Stable | https://claude.ai/artifact/G5eZb3d12tw41HuhpwFzX4 | Xong |
| Dot | Stable | https://claude.ai/artifact/RBhC6Hr5ssrbzDjUrM3dge (khớp từng điểm ảnh) | Xong |
| Count badge | Stable | https://claude.ai/artifact/GqLxnN6XVj6M51349psf8M | Xong |
| Status badge | Stable | https://claude.ai/artifact/9u6TMbWqSwNE9gorfzumhN | Xong; `children` có trong code, FB-33 đóng |
| Badge duo | Stable | https://claude.ai/artifact/FHgE6dpYfH5LdoTeseoVzy | Xong |

## Khi Linh duyệt xong một component (Claude làm, một PR cho cả đợt)

1. `docs/figma-map.md`: Stable; `docs/mapping/<tên>.md`: Trạng thái Stable.
2. `CHANGELOG.md`: dòng "<Tên> Stable"; từ đây mọi thay đổi API ghi changelog.
3. Trang docs: Badge trạng thái `Aligned` đổi `Stable`.
4. Figma (một đợt Code sync, lưu phiên bản trước): thêm dòng Code vào cuối description, như Badge group và Button.

## Dòng Code (đã thêm vào cuối description, CS-027)

- Badge: `Code: healing-ui.vercel.app/docs/badge, npx shadcn add @healing/badge; type, color, size giữ tên Figma; icon=false thành không truyền iconLeading; nút xoá là onRemove.`
- Dot: đã có dòng Code (CS-022).
- Badge group: đã có dòng Code (CS-021, CS-022).
- Count badge: `Code: healing-ui.vercel.app/docs/count-badge, npx shadcn add @healing/count-badge; showRing thành ring; count là số, tự đổi số trên max (99) thành 99+.`
- Status badge: `Code: healing-ui.vercel.app/docs/status-badge, npx shadcn add @healing/status-badge; icon tiến độ vẽ bằng CSS; children thay tên trạng thái.` Thêm câu: `Đổi chữ (dịch): sửa thẳng lớp chữ trong instance (không có text property: một property dùng chung giá trị mặc định cho cả set).`
- Badge duo: `Code: healing-ui.vercel.app/docs/badge-duo, npx shadcn add @healing/badge-duo; label viết hoa bằng CSS, value font mono.`
