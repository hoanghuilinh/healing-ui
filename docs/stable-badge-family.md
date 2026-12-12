# Họ Badge: chuẩn bị Stable

Chuẩn bị 12/12/2026. Stable theo `docs/components-plan.md` F5 bước 6: Linh duyệt bằng mắt (trang duyệt), cập nhật `figma-map.md`, `CHANGELOG.md`, registry, rồi trình dòng "Code: …" thêm vào cuối description của set trong Figma.

## Trạng thái từng component

| Component | Code | Trang duyệt | Việc còn chặn Stable |
|---|---|---|---|
| Badge | Aligned | https://claude.ai/artifact/4Mw6V6WqYVDt2VAyfjUt4p | Kết quả duyệt của Linh; FB-25 (padding vài ô) còn mở |
| Badge group | Aligned | https://claude.ai/artifact/G5eZb3d12tw41HuhpwFzX4 | Kết quả duyệt |
| Dot | Aligned | Chưa có trang riêng (hình đã so qua Badge, Badge group) | Làm trang duyệt Dot, hoặc Linh duyệt qua trang docs |
| Count badge | Aligned | https://claude.ai/artifact/GqLxnN6XVj6M51349psf8M | Kết quả duyệt |
| Status badge | Aligned | https://claude.ai/artifact/9u6TMbWqSwNE9gorfzumhN | Kết quả duyệt; FB-33 (`children`) có thể làm sau Stable nếu thêm prop không phá API |
| Badge duo | Aligned | Chưa (code 12/12) | Trang duyệt Badge duo; kết quả duyệt |

## Khi Linh duyệt xong một component (Claude làm, một PR cho cả đợt)

1. `docs/figma-map.md`: Stable; `docs/mapping/<tên>.md`: Trạng thái Stable.
2. `CHANGELOG.md`: dòng "<Tên> Stable"; từ đây mọi thay đổi API ghi changelog.
3. Trang docs: Badge trạng thái `Aligned` đổi `Stable`.
4. Figma (một đợt Code sync, lưu phiên bản trước): thêm dòng Code vào cuối description, như Badge group và Button.

## Dòng Code soạn sẵn (thêm vào cuối description, sau khi Linh duyệt)

- Badge: `Code: healing-ui.vercel.app/docs/badge, npx shadcn add @healing/badge; type, color, size giữ tên Figma; icon=false thành không truyền iconLeading; nút xoá là onRemove.`
- Dot: đã có dòng Code (CS-022).
- Badge group: đã có dòng Code (CS-021, CS-022).
- Count badge: `Code: healing-ui.vercel.app/docs/count-badge, npx shadcn add @healing/count-badge; showRing thành ring; count là số, tự đổi số trên max (99) thành 99+.`
- Status badge: `Code: healing-ui.vercel.app/docs/status-badge, npx shadcn add @healing/status-badge; icon tiến độ vẽ bằng CSS.`
- Badge duo: `Code: healing-ui.vercel.app/docs/badge-duo, npx shadcn add @healing/badge-duo; label viết hoa bằng CSS, value font mono.`
