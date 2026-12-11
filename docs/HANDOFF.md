# HANDOFF

## Trạng thái

Cập nhật 11/12/2026.

- Repo `hoanghuilinh/healing-ui` đã tạo (trống). Chưa có code, chưa cài gì.
- Phiên 11/12/2026: tách bộ khởi động v04 thành `CLAUDE.md`, `docs/ui-rules.md`, `docs/components-plan.md`, `docs/HANDOFF.md`, `docs/figma-map.md`, `FIGMA_FEEDBACK.md`; bản gốc lưu ở `docs/archive/healing-ui-khoi-dong_v04.md`.
- Đã rà Figma qua MCP: AI Guide spec 0, 1 (mục 1 đến 8), 3 (Việc còn tồn, Lộ trình), 6; 16 collection; họ Badge; set Button; trang 📘 Components (394 component, 120 trang).
- `docs/figma-map.md`: 396 dòng (394 + `.Label`, `.Hint text`), tất cả Planned.
- `docs/tokens-plan.md`: đề xuất sinh `tokens.css`, chờ duyệt.
- `FIGMA_FEEDBACK.md`: 12 mục (6 Variables, 5 họ Badge, 1 Tab list).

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

## Việc Linh cần làm

- **Nên làm sớm:**
  - Bật "Automatically delete head branches": https://github.com/hoanghuilinh/healing-ui/settings (mục Pull Requests).
  - Nối repo với Vercel (Hobby): https://vercel.com/new, chọn repo `healing-ui` (làm sau khi Giai đoạn 0 có code).
  - Kiểm tra Figma MCP trong Claude Code (`/mcp`): phiên cloud 11/12/2026 đã đọc được file.
  - Cho biết email commit: email gắn với tài khoản GitHub `hoanghuilinh` và Vercel (Vercel Hobby chặn deploy nếu tác giả commit khác chủ project).
- **Khi có thời gian:** xử lý `FIGMA_FEEDBACK.md` theo mức ưu tiên (2 mục Cao: quy luật tên cho effect/text style, mốc breakpoint).
- **Ghi nhớ:** commit luôn bằng email của Linh.

## Việc tiếp theo

Giai đoạn 0 theo A9, kế hoạch chi tiết bên dưới (chờ Linh duyệt).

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

Quyết định cần Linh trước khi chạy: email commit; static export (`output: "export"`) ngay từ Giai đoạn 0 hay để Giai đoạn 4 (đề xuất: để Giai đoạn 4, vì chưa cần và dễ vướng route động).
