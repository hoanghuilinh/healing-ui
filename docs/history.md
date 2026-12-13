# History

Phần cũ chuyển từ `docs/HANDOFF.md`.

## 13/12/2026: Việc tiếp theo cũ của HANDOFF (Giai đoạn 1 Token, họ Badge, Icon button)


Giai đoạn 1 (Token), theo thứ tự:

1. Badge F5 bước 5: Linh duyệt trang so Figma và code (artifact); đạt thì bước 6 lên Stable (dòng Code trong description Badge, CHANGELOG). Bước 1 đến 4 xong 12/12/2026: Figma CS-020 (FB-8, FB-9, FB-24), code `badge.tsx` Aligned. Còn mở FB-25 (padding vài ô lệch quy luật).
2. Trang docs foundations đủ: Colors, Gradients, Typography, Spacing, Radius, Shadows (Spacing, Radius thêm 12/12/2026, đọc thẳng file token lúc build qua `src/lib/css-tokens.ts`; có ảnh so trong `test:visual`).
3. Cập nhật trang 📘 Code sync (Trạng thái code, Đồng bộ) sau mỗi PR.
4. Dot Aligned; description Dot, .Dot đã có dòng Code (CS-022).
5. Badge group Aligned. FB-26 xong (CS-023, code và Figma chấm gray); quầng chấm leading modern đã có trong code. FB-31 xong (CS-024): mọi biến thể modern có quầng chấm ở cả hai bên. Linh duyệt trang review Badge group (https://claude.ai/artifact/G5eZb3d12tw41HuhpwFzX4) để lên Stable.
6. Count badge, Status badge F5 bước 1, 2 xong (12/12/2026): bảng `docs/mapping/count-badge.md`, `docs/mapping/status-badge.md`. Bảng đã duyệt. Count badge Aligned (code, docs, test); bước 5 là trang duyệt Figma và code. Status badge Aligned (code, docs, test; chữ cố định), FB-33 (thêm text property `label`, code `children`) chờ Linh. Trang duyệt Count badge: https://claude.ai/artifact/GqLxnN6XVj6M51349psf8M (chờ Linh). Đợt họ 2: chấm đếm trong Icon button dùng Count badge. Vercel Hobby giới hạn 100 deploy/ngày: gom PR nhỏ cùng chủ đề, `vercel.json` bỏ qua commit chỉ đổi docs, test. Trang duyệt Status badge: https://claude.ai/artifact/9u6TMbWqSwNE9gorfzumhN (chờ Linh).
7. **Họ Badge Stable 12/12/2026** (Badge, Badge group, Badge duo, Dot, Count badge, Status badge; Linh duyệt theo đề xuất; `docs/stable-badge-family.md`, CS-027 thêm dòng Code). FB-33 đóng (không thêm text property, xem mapping). Còn mở FB-25 (padding Badge sm có icon, cần ảnh trước, sau). Đợt 2: **Icon button Aligned 12/12/2026** (bảng duyệt; code, docs, test; CS-028 sửa FB-36, đóng FB-37; tooltip thêm khi có Tooltip đợt 4). Trang duyệt Icon button (F5 bước 5): https://claude.ai/artifact/83UJoc9hevdC6JE8pk7hDf (màu icon đã sửa theo Figma; FB-38 sửa CS-030, FB-39 đóng), đạt thì Stable. FB-25 xong (CS-029, code đổi theo). **Icon button group Aligned 12/12/2026** (bảng duyệt, mục hover nền của hierarchy; FB-40 sửa CS-030; code, docs, test); bước 5 là trang duyệt Figma và code. `cn` biết shadow token (tokens:build sinh `TOKEN_SHADOW`). Trang duyệt Dot: https://claude.ai/artifact/RBhC6Hr5ssrbzDjUrM3dge, Badge duo: https://claude.ai/artifact/FHgE6dpYfH5LdoTeseoVzy. Badge duo: bảng `docs/mapping/badge-duo.md`, code, docs, test; FB-34, FB-35 sửa CS-026. Màu gray giữ như Figma (nền 100, viền 300). Họ Badge đủ code: chuẩn bị Stable ở `docs/stable-badge-family.md`, chờ Linh duyệt các trang duyệt.

Kế hoạch Giai đoạn 0 đã làm xong, chuyển sang `docs/history.md`.



## 11/12/2026: kế hoạch Giai đoạn 0 (đã làm xong, PR #1)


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

