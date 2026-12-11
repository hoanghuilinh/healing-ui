# HANDOFF

## Trạng thái

Cập nhật 11/12/2026.

- Giai đoạn 0 làm xong trên nhánh `claude/giai-doan-0` (PR nháp), chờ CI và Vercel:
  - Next 16.4.6 (shadcn CLI 4.24.1 dựng, `-t next -b base`, style `base-nova`), React 19.3, Base UI 1.9, Tailwind 4, `cn` (gói `cn` của shadcn, thay clsx + tailwind-merge), `@healing-icons/react` 1.0.4, next-themes; đã bỏ `lucide-react` và nút Button mẫu.
  - Docs site: `/`, `/docs`, header có nút đổi theme (Hệ thống, Sáng, Tối). Font tạm là font hệ thống, chờ Giai đoạn 1 lấy theo Figma. `globals.css` vẫn là màu mặc định của shadcn, Giai đoạn 1 thay bằng `tokens.css`.
  - Đã chạy ở máy cloud, đều đạt: `check:rules`, `lint`, `typecheck`, `build`, `test:a11y` (axe, 2 trang x sáng/tối, 0 lỗi).
  - Môi trường cloud riêng `healing-ui` (cho phép thêm `ui.shadcn.com`, shadcn CLI cần host này).
  - Test chạy ở máy cloud: đặt `PW_CHROMIUM_PATH=/opt/pw-browsers/chromium`; CI tự cài Chromium.
- Phiên 11/12/2026: tách bộ khởi động v04 thành `CLAUDE.md`, `docs/ui-rules.md`, `docs/components-plan.md`, `docs/HANDOFF.md`, `docs/figma-map.md`, `FIGMA_FEEDBACK.md`; bản gốc lưu ở `docs/archive/healing-ui-khoi-dong_v04.md`.
- Đã rà Figma qua MCP: AI Guide spec 0, 1 (mục 1 đến 8), 3 (Việc còn tồn, Lộ trình), 6; 16 collection; họ Badge; set Button; trang 📘 Components (394 component, 120 trang).
- `docs/figma-map.md`: 396 dòng (394 + `.Label`, `.Hint text`), tất cả Planned.
- `docs/tokens-plan.md`: kế hoạch sinh `tokens.css`, Linh đã duyệt.
- `FIGMA_FEEDBACK.md`: 12 mục; 6 mục đã sửa thẳng trong Figma ngày 11/12/2026 (Linh duyệt tất cả, cho phép AI sửa Figma): 2 biến mốc breakpoint, dòng `Code:` cho 23 effect style và 20 biến Font weight, bỏ Code syntax 2 biến BOOLEAN, dòng ánh xạ màu ở Badge, Dot, .Badge close X, cập nhật AI Guide spec 0, 1, 3, 6 và Changelog. Còn mở: #3 (kiểm ở GĐ1), #7, #8, #9, #11 (làm cùng Badge), #12.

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

## Việc Linh cần làm

- **Nên làm sớm:**
  - Bật "Automatically delete head branches": https://github.com/hoanghuilinh/healing-ui/settings (mục Pull Requests).
  - Nối repo với Vercel (Hobby): https://vercel.com/new, chọn repo `healing-ui`, để mặc định (Vercel tự nhận Next.js và pnpm). Làm ngay để PR Giai đoạn 0 có preview.
  - Kiểm tra Figma MCP trong Claude Code (`/mcp`): phiên cloud 11/12/2026 đã đọc được file.
- **Khi có thời gian:** publish thư viện Figma khi tiện (các sửa ngày 11/12/2026 chỉ thêm biến, description; không đổi instance).
- **Ghi nhớ:** commit luôn bằng email noreply GitHub của Linh (xem Quyết định đã chốt).

## Việc tiếp theo

Giai đoạn 0 theo A10, kế hoạch chi tiết bên dưới (Linh duyệt 11/12/2026). Sau đó Giai đoạn 1: xuất Variables thành `tokens/*.json`, trang duyệt bảng ánh xạ token cho Linh, `tokens:contrast`, `tokens:build` theo `docs/tokens-plan.md`.

### Kế hoạch Giai đoạn 0

Mục tiêu: docs site trống chạy online trên Vercel, CI xanh. Không dựng component, không sinh token (để Giai đoạn 1).

| Bước | Lệnh hoặc việc | File tạo hoặc đổi |
|---|---|---|
| 0 | Kiểm phiên bản trước khi chạy: `pnpm dlx shadcn@latest --help`, `pnpm dlx shadcn@latest init --help` (CLI 4.24, Next 16.5, Tailwind 4.3, Base UI 1.9 ở npm ngày 11/12/2026) | |
| 1 | Dựng Next.js 16 (App Router, TypeScript, Tailwind v4, ESLint, `src/`, Turbopack) bằng shadcn CLI, chọn Base UI. Repo đã có `CLAUDE.md`, `docs/`: dựng ở thư mục tạm rồi chép vào để CLI không từ chối thư mục có sẵn file | `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `components.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `registry/healing/lib/utils.ts` (`cn`) |
| 2 | `pnpm remove lucide-react`; sửa `components.json` bỏ icon Lucide; `pnpm add @healing-icons/react next-themes` (`tw-animate-css` do shadcn init cài) | `package.json`, `components.json` |
| 3 | Sửa `components.json` và `tsconfig.json`: alias `@/registry`, `@/components`, `@/lib`; đường dẫn ui về `registry/healing/ui` | `components.json`, `tsconfig.json` |
| 4 | `package.json`: `engines.node >=22.6`, `packageManager` pnpm; script `dev`, `build`, `lint`, `typecheck` (`next typegen && tsc --noEmit`), `check` | `package.json`, `.nvmrc` (24) |
| 5 | Script kiểm tra A7 (hex, oklch, class màu Tailwind, lucide-react, dấu gạch ngang dài) | `scripts/check-rules.ts` |
| 6 | Khung docs site trống: layout có `next-themes` (`attribute="class"`), trang chủ, trang `/docs` rỗng, `CONTAINER` | `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/docs/page.tsx`, `src/lib/site.ts`, `src/components/ThemeProvider.tsx` |
| 7 | Test a11y tối thiểu: Playwright + `@axe-core/playwright` quét trang chủ, `/docs` (dùng Chromium có sẵn của máy cloud, không `playwright install`) | `tests/a11y.spec.ts`, `playwright.config.ts`, script `test:a11y` |
| 8 | Chạy `pnpm dev` một lần để Next 16 sinh `AGENTS.md`; đọc `node_modules/next/dist/docs/` phần App Router, static export | `AGENTS.md` |
| 9 | CI GitHub Actions: Node 24, `pnpm install --frozen-lockfile`, lint, typecheck, build, check-rules, test:a11y | `.github/workflows/ci.yml` |
| 10 | Thư mục rỗng giữ chỗ theo A4 | `registry/healing/tokens/.gitkeep`, `registry/healing/ui/.gitkeep`, `tokens/.gitkeep`, `tests/` |
| 11 | README ngắn (tiếng Anh): Healing UI là gì, lệnh chạy | `README.md` |
| 12 | Chạy `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:a11y`, check-rules ở máy cloud; commit, push nhánh `claude/giai-doan-0`, mở PR nháp | |
| 13 | Linh nối Vercel; Claude kiểm CI và preview qua REST API, CI xanh thì squash merge | |

