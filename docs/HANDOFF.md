# HANDOFF

## Trạng thái

Cập nhật 11/12/2026 (phiên 4).

- **Giai đoạn 0 xong:** [hoanghuilinh/healing-ui#1](https://github.com/hoanghuilinh/healing-ui/pull/1) đã merge; Vercel đã nối, production deploy chạy (Linh xác nhận bằng ảnh). CI GitHub Actions xanh.
  - Next 16.4.6 (shadcn CLI 4.24.1, `-t next -b base`, style `base-nova`), React 19.3, Base UI 1.9, Tailwind 4, `cn` (gói `cn` của shadcn), `@healing-icons/react` 1.0.4, next-themes; không có Lucide.
  - Docs site `/`, `/docs`, nút đổi theme. Font tạm là font hệ thống; `globals.css` vẫn là màu mặc định shadcn (Giai đoạn 1 thay).
  - Môi trường cloud riêng `healing-ui` (cho phép `ui.shadcn.com`).
- **Figma:** trang mới 📘 Code sync (19399:25) theo dõi hai chiều code và Figma (Nhật ký CS-001 đến CS-007, Việc đang mở, Hộp thư Figma → Code, Đồng bộ, Trạng thái code). Phiên bản "Code sync 11/12/2026: sau đợt chuẩn bị xuất token" lưu trước khi thêm trang. Spec 0, spec 6 mục 34, Changelog đã cập nhật.
- **Giai đoạn 1 đang làm** (nhánh `claude/giai-doan-1-token`):
  - `tokens/*.json`: 13 collection, 1.344 biến, 2.473 alias đều trỏ đúng (`scripts/figma/export-variables.js`, `pnpm tokens:import`).
  - FB-3 đã đếm: 18 biến Component colors đang dùng, 23 chỉ ở trang tài liệu hoặc Archive.
  - Trang duyệt bảng ánh xạ token: https://claude.ai/artifact/EWguoexHr2cn2vmTZg5sfA (42 mục, chờ Linh duyệt).
  - `pnpm test:shots` (375 và 1280, sáng và tối; CI tải lên artifact `screenshots`).
  - `pnpm tokens:contrast` (`scripts/tokens-contrast.ts`, đọc token qua `scripts/lib/tokens.ts`): 267 cặp × 100 tổ hợp, 13 luật (T1 đến T7 chữ 4,5:1; N1 đến N6 icon, control, focus 3:1). Đạt hết trừ 2 cặp hover control brand ở Dark (FB-13, ghi "đã biết", không làm hỏng CI). Bảng chi tiết `docs/contrast.md`; CI dừng nếu bảng lệch với `tokens/*.json`.
  - Figma: CS-008 (link docs site https://healing-ui.vercel.app trên trang 📘 Code sync, FB-13, FB-14). FB-14: 15 nút vẽ tay còn gắn inner-shadow cũ, chờ Linh duyệt ảnh trước, sau.
  - `pnpm tokens:build` (`scripts/tokens-build.ts`): 13 file CSS trong `registry/healing/tokens/`, `cn-config.ts`, dữ liệu docs. Sáng, tối bằng `light-dark()`; khối 3. Color khai báo lại trên `[data-brand]`, `[data-neutral]`, `[data-theme]` nên lồng chủ đề đúng (test `tests/tokens.spec.ts`). Chi tiết và chỗ khác kế hoạch: `docs/tokens-plan.md` mục 9.
  - `globals.css` đã bỏ màu mặc định shadcn, dùng token Healing. Trang docs `/docs/colors` (395 màu, tỉ lệ tương phản, khung đổi brand, neutral, sáng tối, ví dụ lồng 3 cấp).
- Phiên 11/12/2026 (phiên 1): tách bộ khởi động v04 thành tài liệu; rà Figma; `docs/figma-map.md` 396 dòng Planned; `FIGMA_FEEDBACK.md` 12 mục (6 đã sửa).

## Quyết định đã chốt

| Ngày | Quyết định | Lý do |
|---|---|---|
| 11/12/2026 | Base UI thay vì Radix | Ổn định, mặc định của shadcn, có Combobox; dự án mới không có gì phải di chuyển |
| 11/12/2026 | Một repo theo mẫu shadcn registry, không monorepo | Ít cấu hình, dễ vibe code |
| 11/12/2026 | Token trùng 100% tên Figma (kiểu Untitled UI), thêm lớp alias shadcn mỏng; chủ đề nhiều trục bằng data-* | Figma có 497 biến màu, 10 brand, 5 neutral, 10 font; tên shadcn không chứa nổi |
| 11/12/2026 | Icon `@healing-icons/react` | Bộ của Linh, cấm thư viện khác |
| 11/12/2026 | Token: giai đoạn đầu đọc qua Figma MCP, sau chuyển JSON DTCG + script | Nhanh trước, tự động sau |
| 11/12/2026 | Tên và API component theo Figma (AI Guide spec 6 mục 34); Untitled UI React tham khảo tên; shadcn, Base UI làm khung hành vi | Figma đã trưởng thành, đổi theo shadcn sẽ phá override ở file dự án |
| 11/12/2026 | Không cài sẵn hàng loạt component shadcn; dựng từng component theo F5 | API đổi sang API Figma nên không phát hành bản tạm |
| 11/12/2026 | Tên biến CSS lấy từ Code syntax (Web) trong Figma (`--color-text-primary`...); đã bổ sung chỗ thiếu và sửa 2 biến trùng | Một nguồn tên duy nhất, Dev Mode và code giống hệt |
| 11/12/2026 | 4.6 Tactile, 4.7 Button là token cấp component, file CSS riêng, không sinh class | Chỉ phục vụ style kẹo bóng của họ nút; giữ API công khai gọn |
| 11/12/2026 | Trạng thái code theo dõi ở repo (figma-map, trang Lộ trình), không thêm cột vào trang 📘 Components; khi component Stable thì thêm dòng "Code: <link docs>" vào description set | Tránh sửa indexEngine và tránh hai nguồn trạng thái lệch nhau |
| 11/12/2026 | Thử quy trình bằng Badge, Button đứng thứ hai | Badge nhỏ mà vẫn phủ hệ màu utility; Button có 576 biến thể và style kẹo bóng |
| 11/12/2026 | Docs tiếng Anh mặc định, có tiếng Việt | Dev và khách hàng quốc tế đọc được; Linh đọc tiếng Việt |
| 11/12/2026 | Viết `tokens:contrast` trước mọi component | Quy tắc màu chữ trên nền solid chốt bằng số đo |
| 11/12/2026 | Claude được sửa thẳng Figma khi hợp lý, đúng chuẩn ngành; theo quy tắc AI Guide spec 6, ghi Changelog và FIGMA_FEEDBACK | Linh cho phép; giảm vòng chờ, hai bên khớp nhanh hơn |
| 11/12/2026 | Mốc breakpoint web: Tablet từ 768, Desktop từ 1024 (`--breakpoint-tablet`, `--breakpoint-desktop`) | Khớp bố cục compact của Tablet trong Figma; laptop 1024 dùng bố cục Desktop |
| 11/12/2026 | Tên code của effect style, text style theo quy luật cố định (AI Guide spec 1 mục 8) | Style không có trường Code syntax |
| 11/12/2026 | Họ Badge (Dot, Count badge, Status badge, Badge duo, Badge group) làm ngay sau Badge ở đợt 1 | Dùng chung token và giải phẫu |
| 11/12/2026 | Static export để tới Giai đoạn 4 | Chưa cần, tránh vướng route động sớm |
| 11/12/2026 | Commit bằng email noreply của GitHub `87406594+hoanghuilinh@users.noreply.github.com`, tên Linh | Gắn chắc với tài khoản GitHub chủ repo, Vercel Hobby nhận đúng tác giả; không lộ email cá nhân trong lịch sử |
| 11/12/2026 | Đồng bộ khi Figma đổi theo CLAUDE.md A9 (quét Code syntax, xuất lại JSON, so figma-map, báo bảng thay đổi) | Linh sửa Figma thường xuyên |
| 11/12/2026 | Trang 📘 Code sync trong Figma; lưu phiên bản có tên "Code sync …" trước mỗi đợt sửa từ phía code | Linh cần theo dõi, quản lý sửa đổi hai chiều; phiên bản có tên cho phép hoàn tác |
| 11/12/2026 | Môi trường cloud riêng `healing-ui` (thêm `ui.shadcn.com`) thay vì sửa môi trường Default | shadcn CLI cần host này; không mở rộng mạng cho mọi repo |
| 11/12/2026 | `tokens:contrast` đo theo bảng luật cặp (spec 1 mục 7), không nhân chéo mọi token; bỏ viền control (spec 6 mục 18), viền warning, success trang trí, các cặp cấm; lỗi đã ghi FIGMA_FEEDBACK nằm trong danh sách KNOWN | Đo đúng cặp component thực dùng; quyết định đã khoá không thành lỗi giả |
| 11/12/2026 | Sáng, tối bằng `light-dark()` + `color-scheme`, không tách khối Dark | Khối Dark riêng bị khối `[data-brand]` con đè; `light-dark()` lồng mọi cấp đều đúng |
| 11/12/2026 | Không dùng `max-w-*` cỡ áo; khung trang theo token `--container-*` của 5. Breakpoint | Tên spacing token chiếm các class đó (`max-w-6xl` = 40 px); `check:rules` chặn |
| 11/12/2026 | Alias trong `tokens/*.json` dùng slug collection (`{color.…}`); alias kèm opacity lưu `$alias` + `alpha` | Tên collection có dấu chấm; Figma có alias kèm opacity |

## Việc Linh cần làm

- **Nên làm sớm:**
  - Quyết FB-13 (hover, pressed control brand ở Dark nhạt dần) và FB-14 (thay 15 nút vẽ tay bằng instance Button), xem `FIGMA_FEEDBACK.md`.
  - Duyệt trang ánh xạ token: https://claude.ai/artifact/EWguoexHr2cn2vmTZg5sfA, bấm Copy kết quả và dán vào chat.
  - Xoá nhánh `claude/giai-doan-0` trên GitHub nếu còn: https://github.com/hoanghuilinh/healing-ui/branches (từ nay nhánh tự xoá khi merge).
  - Kiểm tra Figma MCP trong Claude Code (`/mcp`): phiên cloud 11/12/2026 đã đọc được file.
- **Khi có thời gian:** publish thư viện Figma khi tiện (các sửa ngày 11/12/2026 chỉ thêm biến, description; không đổi instance).
- **Ghi nhớ:** commit luôn bằng email noreply GitHub của Linh (xem Quyết định đã chốt).

## Việc tiếp theo

Giai đoạn 1 (Token), theo thứ tự:

1. Chờ Linh duyệt trang ánh xạ token (link ở Trạng thái), sửa `docs/tokens-plan.md` theo kết quả. Mục E3, E4 (23 biến không dùng) nếu duyệt thì chuyển nhóm Archive trong Figma (rủi ro Trung: chỉ đổi nhóm, không có instance dùng; ghi CS-008).
2. (Xong) `pnpm tokens:contrast`. Khi Linh duyệt FB-13: sửa biến Figma, xuất lại JSON, xoá 2 dòng KNOWN.
3. (Xong) `pnpm tokens:build`, `cn-config.ts`, thay màu shadcn trong `globals.css`.
4. (Xong) Ví dụ lồng 3 cấp trên `/docs/colors`, test `tests/tokens.spec.ts`. Còn: xuất effect style (shadow, focus ring) từ Figma để sinh `--shadow-*`.
5. Font theo `6. Typography` qua `next/font` (Inter mặc định); Allo cần file font.
6. Trang docs Typography, Spacing, Radius, Shadow (Colors xong); cập nhật trang 📘 Code sync (Trạng thái code, Đồng bộ).

Kế hoạch Giai đoạn 0 đã làm xong, chuyển sang `docs/history.md`.

