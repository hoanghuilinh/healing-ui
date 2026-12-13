# HANDOFF

## Trạng thái

Cập nhật 12/12/2026 (phiên 7).

- **Giai đoạn 0 xong:** [hoanghuilinh/healing-ui#1](https://github.com/hoanghuilinh/healing-ui/pull/1) đã merge; Vercel đã nối, production deploy chạy (Linh xác nhận bằng ảnh). CI GitHub Actions xanh.
  - Next 16.4.6 (shadcn CLI 4.24.1, `-t next -b base`, style `base-nova`), React 19.3, Base UI 1.9, Tailwind 4, `cn` (gói `cn` của shadcn), `@healing-icons/react` 1.0.4, next-themes; không có Lucide.
  - Docs site `/`, `/docs`, nút đổi theme. Font tạm là font hệ thống; `globals.css` vẫn là màu mặc định shadcn (Giai đoạn 1 thay).
  - Môi trường cloud riêng `healing-ui` (cho phép `ui.shadcn.com`).
- **Figma:** trang mới 📘 Code sync (19399:25) theo dõi hai chiều code và Figma (Nhật ký CS-001 đến CS-007, Việc đang mở, Hộp thư Figma → Code, Đồng bộ, Trạng thái code). Phiên bản "Code sync 11/12/2026: sau đợt chuẩn bị xuất token" lưu trước khi thêm trang. Spec 0, spec 6 mục 34, Changelog đã cập nhật.
- **Giai đoạn 1 đang làm** (nhánh `claude/giai-doan-1-token`):
  - `tokens/*.json`: 13 collection, 1.344 biến, 2.473 alias đều trỏ đúng (`scripts/figma/export-variables.js`, `pnpm tokens:import`).
  - FB-3 đã đếm: 18 biến Component colors đang dùng, 23 chỉ ở trang tài liệu hoặc Archive.
  - Trang duyệt bảng ánh xạ token: https://claude.ai/artifact/EWguoexHr2cn2vmTZg5sfA (42 mục; Linh duyệt theo đề xuất 12/12/2026).
  - `pnpm test:shots` (375 và 1280, sáng và tối; CI tải lên artifact `screenshots`).
  - `pnpm tokens:contrast` (`scripts/tokens-contrast.ts`, đọc token qua `scripts/lib/tokens.ts`): 267 cặp × 100 tổ hợp, 13 luật (T1 đến T7 chữ 4,5:1; N1 đến N6 icon, control, focus 3:1). Đạt hết trừ 2 cặp hover control brand ở Dark (FB-13, ghi "đã biết", không làm hỏng CI). Bảng chi tiết `docs/contrast.md`; CI dừng nếu bảng lệch với `tokens/*.json`.
  - Figma: CS-008 (link docs site https://healing-ui.vercel.app trên trang 📘 Code sync, FB-13, FB-14). FB-14: 15 nút vẽ tay còn gắn inner-shadow cũ, chờ Linh duyệt ảnh trước, sau.
  - `pnpm tokens:build` (`scripts/tokens-build.ts`): 13 file CSS trong `registry/healing/tokens/`, `cn-config.ts`, dữ liệu docs. Sáng, tối bằng `light-dark()`; khối 3. Color khai báo lại trên `[data-brand]`, `[data-neutral]`, `[data-theme]` nên lồng chủ đề đúng (test `tests/tokens.spec.ts`). Chi tiết và chỗ khác kế hoạch: `docs/tokens-plan.md` mục 9.
  - `globals.css` đã bỏ màu mặc định shadcn, dùng token Healing. Trang docs `/docs/colors` (395 màu, tỉ lệ tương phản, khung đổi brand, neutral, sáng tối, ví dụ lồng 3 cấp).
- **Phiên 5 (nhánh `claude/token-decisions`, Figma CS-010):**
  - Figma: FB-13 sửa (`Control/hover-dark`, `pressed-dark` giữ bậc default, trừ Yellow, Rose; đề xuất "nhạt dần" cũ sai vì tick trắng còn dưới 3:1). FB-14 sửa ở gốc: 15 trigger trắng đổi effect style sang focus ring neutral, không thay instance. E4: 14 biến không dùng vào nhóm `Archive/`. E3 sửa lại: 9 biến inner-shadow Button vẫn dùng qua effect style, giữ. Spec 1 mục 7, 📘 Code sync, Changelog đã ghi.
  - FB-15 đóng (CS-015): 119 node mồ côi là component Figma tự giữ sau khi xoá, `remove()` không có tác dụng, vô hại.
  - Code: tên class ngắn (`text-primary`, `bg-primary`, `border-secondary`, `text-sm`), `--accent` = `bg-tertiary`, effect style (`shadow-*`, `shadow-focus-ring*`, `backdrop-blur-*`), font Inter, Geist Mono qua `next/font`, `tokens:contrast` không còn cặp "đã biết". Chi tiết `docs/tokens-plan.md` mục 10.
- **Phiên 6 (nhánh `claude/button-style-cu`, Figma CS-011, CS-012):**
  - Figma: Linh bỏ style kẹo bóng của nút, về style cũ (Untitled) theo mẫu Button 13905:14320. Thử ở Playground, Linh duyệt, rồi áp: Button 576 biến thể và 18 họ dùng chung (2.653 biến thể), 0 đổi kích thước; 9 instance Button ở Landing bỏ override bóng kính. Viền nền đậm gắn paint style `Gradient/skeuomorphic-gradient-border`; thêm biến `border-brand_subtle`; viền elevated sang `border-secondary`; 4 effect style focus ring skeuomorphic thành vòng focus + shadow-xs-skeuomorphic (hết vòng xanh cố định trên brand khác). 78 biến 4.7 Button vào Archive. Spec 1 mục 5, spec 2, 3, Playbook 84, spec 7 S14, description 19 set, Code sync, Changelog đã ghi.
  - Code: xuất lại token; `components/button.css` không còn sinh (cả collection ở Archive); 4 `--shadow-focus-ring*-skeuomorphic` đổi giá trị; thêm `border-brand-subtle`. `docs/tokens-plan.md` mục 11, `docs/ui-rules.md` mục Style nút.
  - CS-013: bật Clip content cho node mang style nút (Linh góp ý Icon button chưa giống Button); Count badge Icon button 2xs kéo vào trong mép 2 px; paint style viền nền đậm có `Code: --gradient-skeuomorphic-border` (spec 1 mục 8 thêm quy luật paint style, chưa xuất sang code); đã xoá 2 section thử ở Playground và khoá tạm. PR #6 đã merge.
  - CS-014: FB-17 xong (gỡ 4 khung mẫu `Button/*` ở Elevation & focus; 12 biến inner-shadow và 4 effect style `Button/*` thành `Archive/…`). Rà clip toàn file: không còn node mang style nút bị cắt phần tử con.
  - CS-015: `.Date picker cell` focused đưa vòng focus vào lớp con `Circle` bật clip, khung ngoài tắt clip (Connector dải ngày không bị cắt). 21 paint style `Gradient/Brand|Neutral/*` có dòng Code, `gradients.css` có 22 biến `--gradient-*` (Brand, Neutral khai báo trong phạm vi chủ đề).
  - CS-016: 7 gradient Neutral 180deg đổi tên cho khớp thứ tự màu (dòng Code đổi theo); trang docs Gradients (`/docs/gradients`, có trong test a11y).
  - PR #7 đến #11 đã squash merge theo thứ tự (11/12/2026).
  - Trang docs Shadows (`/docs/shadows`): 8 shadow, 11 focus ring, 4 backdrop blur; dữ liệu `src/lib/generated/effect-tokens.json` do `tokens:build` sinh. PR xếp chồng trên PR #7. Trang có mẫu focus trên nút, ô nhập thật (bấm Tab) và ghi chú bóng ở chế độ tối.
  - Docs site có thanh mục lục bên trái (`src/app/docs/layout.tsx`, `DocsNav`); mục lục khai báo một chỗ ở `DOCS_NAV` (`src/lib/site.ts`), trang `/docs` dùng chung. Trang mới: chỉ cần thêm vào `DOCS_NAV`; `tests/pages.ts` lấy danh sách từ đó, `tests/nav.spec.ts` báo lỗi nếu có trang dưới `src/app/docs` chưa vào mục lục.
  - Button F5 bước 1, 2: bảng ánh xạ prop ở `docs/mapping/button.md`, Linh duyệt (mặc định md, bỏ prop `show*`). Lưu ý: kế hoạch ghi Badge thử quy trình trước, Button sau; Linh duyệt làm Button luôn (11/12/2026).
  - CS-017: description 13 component hết mã hoá lặp (FB-18), description Button khớp style mới (FB-19), blur overlay 24 (FB-20), paint style `Gradient/overlay-border` và token `--gradient-overlay-border` (FB-21); FB-22 đóng (không phải lỗi); mở FB-23 (Icon button, Close button overlay còn kẹo bóng).
  - Button F5 bước 4: `registry/healing/ui/button.tsx` (client) + `button-variants.ts` (style, gọi được từ server), trang `/docs/button`. Chờ Linh duyệt bằng mắt; chưa có `registry.json` (Giai đoạn 4).
  - Trang docs Typography (`/docs/typography`): 18 cỡ chữ, độ đậm, chữ mã; số px đọc từ trình duyệt nên thấy cỡ display đổi theo breakpoint. Paint style gradient xuất sang code: `export-paints.js` → `gradients.css`.
  - CS-018: FB-23 xong (Icon button, Close button overlay, glass về style mới). `scripts/figma/scan-descriptions.js` quét description mã hoá lặp, thêm vào CLAUDE.md A9 bước 1.
  - Sửa viền gradient của nút (primary, overlay): shorthand `mask` đặt lại `mask-composite`, làm gradient phủ kín nút overlay; đổi sang longhand.
  - So ảnh tự động (`pnpm test:visual`, có trong `pnpm check` và CI): trang Button, 5 mục, hover, focus, active ép bằng DevTools; kèm test cấu trúc viền gradient. Đã thử: bản lỗi mask của PR #12 làm 27/29 test đỏ. So ảnh chỉ chạy trên CI vì máy cloud vẽ chữ khác máy CI (lệch khoảng 6%); ảnh gốc lấy từ CI. Đổi giao diện có chủ đích: CI đỏ, chạy `pnpm test:visual:from-ci <số PR>`, xem ảnh, commit. CI đỏ ngoài ý muốn thì tải artifact `visual-diff` xem ảnh lệch. Có thêm 4 trang token (Colors, Gradients, Shadows, Typography), sáng và tối, ngưỡng màu 0, tối đa 100 điểm ảnh lệch: đổi `bg-secondary` một bậc (neutral-50 sang 100) làm Colors, Shadows đỏ.
- **Phiên 7 (12/12/2026):**
  - Button **Stable** (Linh duyệt trang so Figma và code): `registry.json` có `button`, `tokens`, `utils`; `pnpm build` chạy `shadcn build` sinh `public/r/` (không commit); `check:rules` dừng nếu `registry.json` thiếu file trong `registry/healing`. Smoke test: dự án Next trống cài `@healing/button` bằng một lệnh, build và hiển thị đúng. Trang docs có nhãn Stable và mục Cài đặt. `CHANGELOG.md` mới.
  - Figma CS-019: dòng `Code: https://healing-ui.vercel.app/docs/button` cuối description Button.
  - `docs/lessons.md`: bài học Figma, code, kiểm thử, GitHub, cách làm việc; đọc đầu mỗi phiên.
  - `.claude/settings.json` (PR #14, Linh merge): Claude được merge PR, chuyển ready, đẩy nhánh `claude/*`.
- **Trang chủ (13/12/2026, nhánh `claude/trang-chu`):** `src/app/page.tsx` có câu giới thiệu, 3 con số và danh sách component Stable. Tất cả đọc lúc build từ `DOCS_NAV`, `docs/figma-map.md` (cột Trạng thái) và `tokens/brand.json`, không gõ tay. Build dừng nếu `DOCS_NAV` có component mà figma-map không có dòng.
- Phiên 11/12/2026 (phiên 1): tách bộ khởi động v04 thành tài liệu; rà Figma; `docs/figma-map.md` 396 dòng Planned; `FIGMA_FEEDBACK.md` 12 mục (6 đã sửa).

## Quyết định đã chốt

| Ngày | Quyết định | Lý do |
|---|---|---|
| 12/12/2026 | `vercel.json` `ignoreCommand`: bỏ qua build Vercel khi commit cuối chỉ đổi `docs/`, `tests/`, `*.md`, `.github/`, `screenshots/` | Vercel Hobby giới hạn 100 deploy mỗi ngày (chạm ngày 12/12). Chỉ xét commit cuối: preview PR có thể cũ nếu commit cuối chỉ đổi tài liệu; `main` squash merge nên luôn đúng |
| 11/12/2026 | Base UI thay vì Radix | Ổn định, mặc định của shadcn, có Combobox; dự án mới không có gì phải di chuyển |
| 11/12/2026 | Một repo theo mẫu shadcn registry, không monorepo | Ít cấu hình, dễ vibe code |
| 11/12/2026 | Token trùng 100% tên Figma (kiểu Untitled UI), thêm lớp alias shadcn mỏng; chủ đề nhiều trục bằng data-* | Figma có 497 biến màu, 10 brand, 5 neutral, 10 font; tên shadcn không chứa nổi |
| 11/12/2026 | Icon `@healing-icons/react` | Bộ của Linh, cấm thư viện khác |
| 11/12/2026 | Token: giai đoạn đầu đọc qua Figma MCP, sau chuyển JSON DTCG + script | Nhanh trước, tự động sau |
| 11/12/2026 | Tên và API component theo Figma (AI Guide spec 6 mục 34); Untitled UI React tham khảo tên; shadcn, Base UI làm khung hành vi | Figma đã trưởng thành, đổi theo shadcn sẽ phá override ở file dự án |
| 11/12/2026 | Không cài sẵn hàng loạt component shadcn; dựng từng component theo F5 | API đổi sang API Figma nên không phát hành bản tạm |
| 11/12/2026 | Tên biến CSS lấy từ Code syntax (Web) trong Figma (`--color-text-primary`...); đã bổ sung chỗ thiếu và sửa 2 biến trùng | Một nguồn tên duy nhất, Dev Mode và code giống hệt |
| 11/12/2026 | 4.6 Tactile là token cấp component, file CSS riêng, không sinh class (4.7 Button đã vào Archive, CS-012) | Chỉ phục vụ Tactile button; giữ API công khai gọn |
| 11/12/2026 | Trạng thái code theo dõi ở repo (figma-map, trang Lộ trình), không thêm cột vào trang 📘 Components; khi component Stable thì thêm dòng "Code: <link docs>" vào description set | Tránh sửa indexEngine và tránh hai nguồn trạng thái lệch nhau |
| 11/12/2026 | Thử quy trình bằng Badge, Button đứng thứ hai | Badge nhỏ mà vẫn phủ hệ màu utility; Button có 576 biến thể; style nút về bộ cũ (CS-011) |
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
| 11/12/2026 | Class màu tên ngắn qua namespace Tailwind (`--text-color-*`, `--background-color-*`, `--border-color-*`, `@theme inline reference`); cỡ chữ `text-sm` | Như Untitled UI; dễ đọc, gợi ý class gọn; tên biến CSS vẫn đúng Code syntax Figma |
| 11/12/2026 | Font qua móc `var(--font-<tên>, "<Tên>")` trong token, app tự nạp (`next/font`) | Registry không phụ thuộc Next; app nào cũng dùng được |
| 11/12/2026 | Effect style xuất riêng (`tokens/styles/effects.json`), sinh `--shadow-*`, `--blur-*` theo dòng `Code:` | Style không có Code syntax; quy luật spec 1 mục 8 |
| 11/12/2026 | Biến hết dùng chuyển nhóm `Archive/` trong Figma (ẩn publish), code bỏ qua | Không xoá (spec 6), vẫn tra cứu được |
| 11/12/2026 | Style nút về bộ cũ (Untitled): effect style chung thay token riêng của nút; Tactile button giữ kiểu riêng | Linh chọn; ít token nội bộ, dễ dựng bằng class `shadow-*` |
| 11/12/2026 | Alias trong `tokens/*.json` dùng slug collection (`{color.…}`); alias kèm opacity lưu `$alias` + `alpha` | Tên collection có dấu chấm; Figma có alias kèm opacity |

## Việc Linh cần làm

- **Nên làm sớm:**
  - Xoá nhánh `claude/giai-doan-0` trên GitHub nếu còn: https://github.com/hoanghuilinh/healing-ui/branches.
- **Khoảng 01/2027 (sau 1 tháng) (Linh chốt 12/12/2026: publish khi dự án xong phần lớn, vì Figma còn đổi nhiều):** publish thư viện Figma: CS-010 (Brand Control Dark, 15 trigger, 14 biến Archive), CS-011, CS-012 (style nút của Button và 18 họ, 4 effect style focus ring, 78 biến 4.7 Button vào Archive). File dùng thư viện (Docs & Examples) chỉ đổi sau khi publish.
- **Ghi nhớ:** commit luôn bằng email noreply GitHub của Linh (xem Quyết định đã chốt).

## Việc tiếp theo

Giai đoạn 1 (Token), theo thứ tự:

1. Badge F5 bước 5: Linh duyệt trang so Figma và code (artifact); đạt thì bước 6 lên Stable (dòng Code trong description Badge, CHANGELOG). Bước 1 đến 4 xong 12/12/2026: Figma CS-020 (FB-8, FB-9, FB-24), code `badge.tsx` Aligned. Còn mở FB-25 (padding vài ô lệch quy luật).
2. Trang docs foundations đủ: Colors, Gradients, Typography, Spacing, Radius, Shadows (Spacing, Radius thêm 12/12/2026, đọc thẳng file token lúc build qua `src/lib/css-tokens.ts`; có ảnh so trong `test:visual`).
3. Cập nhật trang 📘 Code sync (Trạng thái code, Đồng bộ) sau mỗi PR.
4. Dot Aligned; description Dot, .Dot đã có dòng Code (CS-022).
5. Badge group Aligned. FB-26 xong (CS-023, code và Figma chấm gray); quầng chấm leading modern đã có trong code. FB-31 xong (CS-024): mọi biến thể modern có quầng chấm ở cả hai bên. Linh duyệt trang review Badge group (https://claude.ai/artifact/G5eZb3d12tw41HuhpwFzX4) để lên Stable.
6. Count badge, Status badge F5 bước 1, 2 xong (12/12/2026): bảng `docs/mapping/count-badge.md`, `docs/mapping/status-badge.md`. Bảng đã duyệt. Count badge Aligned (code, docs, test); bước 5 là trang duyệt Figma và code. Status badge Aligned (code, docs, test; chữ cố định), FB-33 (thêm text property `label`, code `children`) chờ Linh. Trang duyệt Count badge: https://claude.ai/artifact/GqLxnN6XVj6M51349psf8M (chờ Linh). Đợt họ 2: chấm đếm trong Icon button dùng Count badge. Vercel Hobby giới hạn 100 deploy/ngày: gom PR nhỏ cùng chủ đề, `vercel.json` bỏ qua commit chỉ đổi docs, test. Trang duyệt Status badge: https://claude.ai/artifact/9u6TMbWqSwNE9gorfzumhN (chờ Linh).
7. **Họ Badge Stable 12/12/2026** (Badge, Badge group, Badge duo, Dot, Count badge, Status badge; Linh duyệt theo đề xuất; `docs/stable-badge-family.md`, CS-027 thêm dòng Code). FB-33 đóng (không thêm text property, xem mapping). Còn mở FB-25 (padding Badge sm có icon, cần ảnh trước, sau). Đợt 2: **Icon button Aligned 12/12/2026** (bảng duyệt; code, docs, test; CS-028 sửa FB-36, đóng FB-37; tooltip thêm khi có Tooltip đợt 4). Trang duyệt Icon button (F5 bước 5): https://claude.ai/artifact/83UJoc9hevdC6JE8pk7hDf (màu icon đã sửa theo Figma; FB-38 sửa CS-030, FB-39 đóng), đạt thì Stable. FB-25 xong (CS-029, code đổi theo). **Icon button group Aligned 12/12/2026** (bảng duyệt, mục hover nền của hierarchy; FB-40 sửa CS-030; code, docs, test); bước 5 là trang duyệt Figma và code. `cn` biết shadow token (tokens:build sinh `TOKEN_SHADOW`). Trang duyệt Dot: https://claude.ai/artifact/RBhC6Hr5ssrbzDjUrM3dge, Badge duo: https://claude.ai/artifact/FHgE6dpYfH5LdoTeseoVzy. Badge duo: bảng `docs/mapping/badge-duo.md`, code, docs, test; FB-34, FB-35 sửa CS-026. Màu gray giữ như Figma (nền 100, viền 300). Họ Badge đủ code: chuẩn bị Stable ở `docs/stable-badge-family.md`, chờ Linh duyệt các trang duyệt.

Kế hoạch Giai đoạn 0 đã làm xong, chuyển sang `docs/history.md`.

